# Projet d'examen - Data Collection

Scraping (Selenium), extraction de tables PDF (pdfplumber), nettoyage, base de données SQL et application Streamlit.

| Fichier / dossier | Rôle |
|---|---|
| `Examen_Data_Collection.ipynb` | **Notebook unique** : scraping Selenium (Books to Scrape, Gaaraas, Dakar-Auto motos & scooters), bulletins météo (PDF), nettoyage, base SQL |
| `my_data_app.py` | Application Streamlit : scraper, télécharger les données brutes, dashboard des données nettoyées, formulaires |
| `scraping.db` | Base SQLite : tables `*_raw` (non nettoyées) et `*_clean` (nettoyées) |
| `data/` | CSV bruts (`*_raw.csv`), nettoyés (`*_clean.csv`) et exportés avec Web Scraper (`*_webscraper.csv`) |
| `Bulletins_2020/`, `Bulletins_2021/` | PDF des bulletins climatologiques (ANACIM) |
| `formulaires/` | XLSForm à importer dans Kobo + script Google Apps Script pour Google Forms |
| `.streamlit/config.toml` | Thème de l'application |

## Notebook (Colab)
Placer le dossier du projet à la racine de My Drive (`Examen_Data_Collection`) : le notebook monte le Drive et lit/écrit via la variable `chemin`.

## Lancer l'application en local
```
pip install -r requirements.txt
streamlit run my_data_app.py
```

## Formulaires d'évaluation
* **Kobo** : importer `formulaires/formulaire_kobo_xlsform.xlsx`, puis déployer.
* **Google Forms** : coller `formulaires/google_forms_apps_script.gs` dans https://script.google.com et exécuter `creerFormulaire()`.
* Liens définis en haut de `my_data_app.py` (`URL_KOBO`, `URL_GOOGLE_FORMS`).
