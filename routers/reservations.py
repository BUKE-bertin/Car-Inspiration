from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from database import get_db

router = APIRouter(prefix="/api/reservations", tags=["Réservations"])

@router.get("", response_model=List[schemas.ReservationResponse])
def get_all_reservations(db: Session = Depends(get_db)):
    return db.query(models.Reservation).all()

@router.get("/client/{client_id}", response_model=List[schemas.ReservationResponse])
def get_client_reservations(client_id: str, db: Session = Depends(get_db)):
    return db.query(models.Reservation).filter(models.Reservation.id_client == client_id).all()

@router.post("", response_model=schemas.ReservationResponse, status_code=201)
def create_reservation(request: schemas.ReservationCreate, db: Session = Depends(get_db)):
    # Vérifier si le client, le véhicule et l'utilisateur existent
    vehicule = db.query(models.Vehicule).filter(models.Vehicule.id_vehicule == request.id_vehicule).first()
    if not vehicule:
        raise HTTPException(status_code=404, detail="Véhicule non trouvé")
    
    if vehicule.status != 'disponible':
        raise HTTPException(status_code=400, detail="Ce véhicule n'est pas disponible")

    # Mettre à jour le statut du véhicule
    vehicule.status = 'loue'

    # Créer la réservation
    db_reservation = models.Reservation(
        id_reservation=request.id_reservation,
        date_debut=request.date_debut,
        date_fin=request.date_fin,
        montant_total=request.montant_total,
        id_client=request.id_client,
        id_vehicule=request.id_vehicule,
        id_user=request.id_user
    )
    if request.date_reservation:
        db_reservation.date_reservation = request.date_reservation

    db.add(db_reservation)
    db.commit()
    db.refresh(db_reservation)
    return db_reservation

@router.delete("/{id}", status_code=204)
def delete_reservation(id: str, db: Session = Depends(get_db)):
    db_reservation = db.query(models.Reservation).filter(models.Reservation.id_reservation == id).first()
    if not db_reservation:
        raise HTTPException(status_code=404, detail="Réservation non trouvée")
    
    # Rendre le véhicule disponible
    vehicule = db.query(models.Vehicule).filter(models.Vehicule.id_vehicule == db_reservation.id_vehicule).first()
    if vehicule:
        vehicule.status = 'disponible'

    db.delete(db_reservation)
    db.commit()
    return None
