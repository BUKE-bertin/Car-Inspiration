# DriveWay - Système de Gestion d'Agence de Location de Voiture

## 📝 Présentation du Projet
Ce projet est une application web complète (Full-Stack) permettant de gérer les opérations quotidiennes d'une agence de location de véhicules. Il répond aux besoins des administrateurs, des agents et des clients.

**Étudiants :** Sissoko Malamine – Epou Komi Igor – Awaya Prunel

## 🚀 Fonctionnalités
### Pour les Clients
- **Consultation du parc :** Visualisation des véhicules disponibles en temps réel.
- **Réservation :** Choix des dates et calcul automatique du prix total.
- **Espace Client :** Suivi des réservations passées et en cours.

### Pour les Agents & Administrateurs
- **Tableau de Bord :** Statistiques en temps réel (disponibilité, réservations actives).
- **Gestion du Parc :** Ajout, modification, suppression et suivi de l'état des véhicules.
- **Gestion des Réservations :** Validation des locations et suivi des sorties.
- **Gestion des Retours :** Enregistrement des retours avec évaluation de l'état du véhicule et calcul de frais supplémentaires si nécessaire.
- **Gestion des Clients :** Consultation de la liste des clients inscrits.

## 🛠️ Stack Technique
- **Backend :** Python (FastAPI), SQLAlchemy, SQLite, JWT (Authentification).
- **Frontend :** React, Vite, Tailwind CSS v4, Lucide React (Icônes).
- **Communication :** REST API.

## ⚙️ Installation et Lancement

### 1. Backend (FastAPI)
1. Ouvrez un terminal à la racine du projet.
2. Activez l'environnement virtuel :
   ```powershell
   .\venv\Scripts\activate
   ```
3. Installez les dépendances :
   ```bash
   pip install -r requirements.txt
   ```
4. Lancez le serveur :
   ```bash
   uvicorn main:app --reload
   ```
   *L'API sera accessible sur http://localhost:8000. La documentation interactive est sur http://localhost:8000/docs.*

### 2. Frontend (React)
1. Ouvrez un second terminal dans le dossier `frontend`.
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Lancez l'application :
   ```bash
   npm run dev
   ```
   *L'application sera accessible sur http://localhost:5173.*

## 👤 Guide d'Utilisation
1. **Inscription :** Cliquez sur "Se connecter" puis "Créer un compte". Choisissez si vous êtes un **Client** ou un **Agent**.
2. **Dashboard :**
   - Si vous êtes **Client**, vous accéderez à votre historique de réservations.
   - Si vous êtes **Agent**, vous accéderez à l'interface de gestion (Statistiques, Parc, Réservations, Clients).
3. **Réservation :** Sur la page d'accueil, choisissez une voiture disponible et cliquez sur "Réserver".

---
*Projet réalisé dans le cadre du module de Gestion de Projet.*
