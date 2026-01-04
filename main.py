from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine,SessionLocal
from models import Base,Item,Order,OrderItem

Base.metadata.create_all(bind=engine)

app=FastAPI()
app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"],
  allow_methods=["*"],
  allow_headers=["*"]
)

@app.get("/items")
def items():
  db=SessionLocal()
  data=db.query(Item).all()
  db.close()
  return data

@app.post("/orders")
def order(o:dict):
  db=SessionLocal()
  ord=Order(address=o["address"],phone=o["phone"])
  db.add(ord)
  db.commit()
  db.refresh(ord)
  for i in o["items"]:
    db.add(OrderItem(order_id=ord.id,item_id=i["id"],qty=i["qty"]))
  db.commit()
  db.close()
  return {"status":"ok"}
