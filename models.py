from sqlalchemy import Column,Integer,String,Float,Boolean,ForeignKey
from sqlalchemy.orm import declarative_base,relationship

Base = declarative_base()

class User(Base):
    __tablename__="users"
    id=Column(Integer,primary_key=True)
    email=Column(String(100))

class Item(Base):
    __tablename__="items"
    id=Column(Integer,primary_key=True)
    name=Column(String(100))
    price=Column(Float)
    in_stock=Column(Boolean)

class Order(Base):
    __tablename__="orders"
    id=Column(Integer,primary_key=True)
    address=Column(String(255))
    phone=Column(String(20))
    status=Column(String(20),default="PLACED")
    items=relationship("OrderItem",cascade="all,delete")

class OrderItem(Base):
    __tablename__="order_items"
    id=Column(Integer,primary_key=True)
    order_id=Column(Integer,ForeignKey("orders.id"))
    item_id=Column(Integer)
    qty=Column(Integer)
