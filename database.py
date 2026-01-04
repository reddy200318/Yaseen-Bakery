from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from urllib.parse import quote_plus

password = quote_plus("Fuckoff@8520")
DATABASE_URL = f"mysql+pymysql://root:{password}@localhost/yaseenbakery"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
