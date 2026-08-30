import os
import pandas as pd
from sqlalchemy import create_engine
from dotenv import load_dotenv

SCRIPT_DIR = os.path.dirname(__file__)
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
PROCESSED_PATH = os.path.join(PROJECT_ROOT, "data", "processed", "cleaned_stock_prices.csv")

def load_to_postgres():
    load_dotenv(os.path.join(PROJECT_ROOT, ".env"))

    connection_string = (
        f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}"
        f"@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
    )
    engine = create_engine(connection_string)

    df = pd.read_csv(PROCESSED_PATH, parse_dates=["date"])
    df.to_sql("stock_prices", engine, if_exists="append", index=False)
    print(f"Loaded {len(df)} rows into stock_prices.")

if __name__ == "__main__":
    load_to_postgres()