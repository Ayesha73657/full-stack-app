import os

from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "mysql+pymysql://root:password@localhost:3306/taskdb",
)

APP_NAME = "Task Management API"
APP_VERSION = "1.0.0"