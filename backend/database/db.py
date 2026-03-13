from sqlalchemy import create_engine, Column, Integer, String, Date
from sqlalchemy.orm import declarative_base, sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(bind=engine)

Base = declarative_base()

class Medicine(Base):

    __tablename__ = "medicines"

    id = Column(Integer, primary_key=True)
    name = Column(String)
    batch_no = Column(String)
    quantity = Column(Integer)
    expiry_date = Column(Date)
    supplier = Column(String)

Base.metadata.create_all(bind=engine)