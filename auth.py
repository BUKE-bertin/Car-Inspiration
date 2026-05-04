from passlib.context import CryptContext
from datetime import datetime, timedelta
from jose import JWTError, jwt
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import models
from database import get_db
from sqlalchemy.orm import Session

# ============ CONFIGURATION ============
SECRET_KEY = "votre-clé-secrète-très-longue-minimum-32-caractères"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# ============ HACHAGE DES MOTS DE PASSE ============
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    """Hache un mot de passe en plaintext"""
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Compare un mot de passe plaintext avec un mot de passe haché"""
    return pwd_context.verify(plain_password, hashed_password)

# ============ CRÉATION DES TOKENS JWT ============
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Crée un JWT token valide pour un certain temps"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# ============ CONFIGURATION OAUTH2 ============
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

# ============ VÉRIFICATION DES TOKENS ============
async def get_current_user(
    token: str = Depends(oauth2_scheme), 
    db: Session = Depends(get_db)
):
    """Vérifie le token JWT et retourne l'utilisateur ou le client"""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Impossible de valider les credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        id_user: str = payload.get("sub")
        user_type: str = payload.get("type", "user")
        if id_user is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    if user_type == "client":
        user = db.query(models.Client).filter(models.Client.id_client == id_user).first()
        if user:
            user.role = "client" # Inject role dynamically for frontend
    else:
        user = db.query(models.Utilisateur).filter(models.Utilisateur.id_user == id_user).first()
        
    if user is None:
        raise credentials_exception
    return user
