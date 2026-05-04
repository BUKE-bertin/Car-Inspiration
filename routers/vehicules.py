from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from database import get_db

router = APIRouter(prefix="/api/vehicules", tags=["Véhicules"])

@router.get("", response_model=List[schemas.VehiculeResponse])
def get_all_vehicules(db: Session = Depends(get_db)):
    return db.query(models.Vehicule).all()

@router.get("/{id}", response_model=schemas.VehiculeResponse)
def get_vehicule(id: str, db: Session = Depends(get_db)):
    vehicule = db.query(models.Vehicule).filter(models.Vehicule.id_vehicule == id).first()
    if not vehicule:
        raise HTTPException(status_code=404, detail="Véhicule non trouvé")
    return vehicule

@router.post("", response_model=schemas.VehiculeResponse, status_code=201)
def create_vehicule(request: schemas.VehiculeCreate, db: Session = Depends(get_db)):
    db_vehicule = models.Vehicule(**request.model_dump())
    db.add(db_vehicule)
    db.commit()
    db.refresh(db_vehicule)
    return db_vehicule

@router.put("/{id}", response_model=schemas.VehiculeResponse)
def update_vehicule(id: str, request: schemas.VehiculeCreate, db: Session = Depends(get_db)):
    db_vehicule = db.query(models.Vehicule).filter(models.Vehicule.id_vehicule == id).first()
    if not db_vehicule:
        raise HTTPException(status_code=404, detail="Véhicule non trouvé")
    
    update_data = request.model_dump(exclude={"id_vehicule"})
    for key, value in update_data.items():
        setattr(db_vehicule, key, value)
        
    db.commit()
    db.refresh(db_vehicule)
    return db_vehicule

@router.delete("/{id}", status_code=204)
def delete_vehicule(id: str, db: Session = Depends(get_db)):
    db_vehicule = db.query(models.Vehicule).filter(models.Vehicule.id_vehicule == id).first()
    if not db_vehicule:
        raise HTTPException(status_code=404, detail="Véhicule non trouvé")
    db.delete(db_vehicule)
    db.commit()
    return None
