import os
import pandas as pd

SCRIPT_DIR = os.path.dirname(__file__)
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
RAW_DIR = os.path.join(PROJECT_ROOT, "data", "raw", "SP500_Data_10Y")
PROCESSED_DIR = os.path.join(PROJECT_ROOT, "data", "processed")

TICKERS = [
    "AAPL", "MSFT", "NVDA", "ADBE", "CSCO", "ORCL", "CRM",
    "JPM", "BAC", "GS", "MA", "V",
    "JNJ", "PFE", "ABT", "UNH",
    "AMZN", "TSLA", "MCD", "NKE", "SBUX", "KO", "PEP",
    "BA", "CAT", "GE",
    "XOM", "CVX",
    "GOOGL", "META",
]

def clean_ticker_file(ticker):
    file_path = os.path.join(RAW_DIR, f"{ticker}.csv")
    df = pd.read_csv(file_path, skiprows=3, header=None,
                      names=["Date", "Close", "High", "Low", "Open", "Volume"])
    df["Date"] = pd.to_datetime(df["Date"], format="%Y-%m-%d")
    for col in ["Close", "High", "Low", "Open", "Volume"]:
        df[col] = pd.to_numeric(df[col])
    df["Ticker"] = ticker
    return df

def build_combined_dataset():
    all_data = []
    for ticker in TICKERS:
        try:
            all_data.append(clean_ticker_file(ticker))
        except Exception as e:
            print(f"Failed on {ticker}: {e}")

    combined = pd.concat(all_data, ignore_index=True)
    combined.columns = combined.columns.str.lower()
    return combined

if __name__ == "__main__":
    os.makedirs(PROCESSED_DIR, exist_ok=True)
    combined = build_combined_dataset()
    output_path = os.path.join(PROCESSED_DIR, "cleaned_stock_prices.csv")
    combined.to_csv(output_path, index=False)
    print(f"Saved {len(combined)} rows to {output_path}")