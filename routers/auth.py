from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Union
import models
import schemas
from database import get_db
from auth import verify_password, create_access_token, get_current_user

router = APIRouter(prefix="/api/auth", tags=["Auth"])

@router.post("/login", response_model=schemas.Token)
def login(request: schemas.LoginRequest, db: Session = Depends(get_db)):
    is_client = False
    # Check if Agent/Admin
    user = db.query(models.Utilisateur).filter(models.Utilisateur.id_user == request.username).first()
    
    # Check if Client
    if not user:
        user = db.query(models.Client).filter(models.Client.id_client == request.username).first()
        is_client = True

    if not user or not verify_password(request.password, user.mot_de_passe):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Identifiants invalides",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user_id = user.id_client if is_client else user.id_user
    user_type = "client" if is_client else "user"
    
    access_token = create_access_token(data={"sub": user_id, "type": user_type})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=Union[schemas.UtilisateurResponse, schemas.ClientResponse])
def read_current_user(current_user: Union[models.Utilisateur, models.Client] = Depends(get_current_user)):
    return current_user
