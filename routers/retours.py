from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import date
import models, schemas
from database import get_db

router = APIRouter(prefix="/api/retours", tags=["Retours"])

@router.get("", response_model=List[schemas.RetourResponse])
def get_all_retours(db: Session = Depends(get_db)):
    return db.query(models.Retour).all()

@router.post("", response_model=schemas.RetourResponse, status_code=201)
def create_retour(request: schemas.RetourCreate, db: Session = Depends(get_db)):
    # 1. Vérifier si la réservation existe
    reservation = db.query(models.Reservation).filter(models.Reservation.id_reservation == request.id_reservation).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Réservation introuvable.")
    
    # 2. Vérifier si un retour existe déjà pour cette réservation
    existing_retour = db.query(models.Retour).filter(models.Retour.id_reservation == request.id_reservation).first()
    if existing_retour:
        raise HTTPException(status_code=400, detail="Un retour a déjà été enregistré pour cette réservation.")

    # 3. Récupérer le véhicule associé
    vehicule = db.query(models.Vehicule).filter(models.Vehicule.id_vehicule == reservation.id_vehicule).first()
    if not vehicule:
        raise HTTPException(status_code=404, detail="Véhicule associé introuvable.")

    # 4. Créer le retour
    db_retour = models.Retour(
        id_retour=request.id_retour,
        date_retour=request.date_retour,
        etat_voiture=request.etat_voiture,
        frais_supplementaire=request.frais_supplementaire,
        id_reservation=request.id_reservation
    )
    db.add(db_retour)

    # 5. Mettre à jour le statut du véhicule en fonction de l'état
    if request.etat_voiture in [schemas.EtatVoitureEnum.dommages_majeurs, schemas.EtatVoitureEnum.dommages_mineurs]:
        vehicule.status = "maintenance"
    else:
        vehicule.status = "disponible"

    db.commit()
    db.refresh(db_retour)
    return db_retour
