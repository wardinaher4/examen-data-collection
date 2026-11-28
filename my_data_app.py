import streamlit as st
import pandas as pd
import sqlite3
from requests import get
from bs4 import BeautifulSoup as bs

# Formulaires
URL_KOBO = 'https://ee.kobotoolbox.org/dYpdw0Pt'
URL_GOOGLE_FORMS = 'https://docs.google.com/forms/d/e/1FAIpQLSdeWKQpiPRxIoPqgpRRBfEytoc2aBZbh6K7nkGIp8uoxEfeKA/viewform'

st.markdown("<h1 style='text-align: center; color: black;'>MY DATA APP</h1>", unsafe_allow_html=True)

st.markdown("""
This app allows you to scrape, download and visualize data collected on Books to Scrape, Gaaraas,
Dakar-Auto (motos & scooters) and on weather bulletins.
* **Python libraries:** pandas, streamlit, requests, bs4, sqlite3
* **Data sources:** [Books to Scrape](https://books.toscrape.com/), [Gaaraas](https://www.gaaraas.com/fr/users/dakar-auto),
[Dakar-Auto](https://dakar-auto.com/senegal/motos-and-scooters-3), weather bulletins (PDF).
* **Download:** use the icon at the top right of each displayed table.
""")

# Style
st.markdown('''<style> .stButton>button {
    font-size: 12px;
    height: 3em;
    width: 25em;
}</style>''', unsafe_allow_html=True)
st.markdown("""
<style>
div.stButton {text-align:center}
</style>""", unsafe_allow_html=True)


# Scraper
def scraper(source):
    data = []
    for index_page in range(1, 6):
        if source == 'books':
            url = f'https://books.toscrape.com/catalogue/page-{index_page}.html'
        elif source == 'gaaraas':
            url = f'https://www.gaaraas.com/fr/users/dakar-auto?page={index_page}'
        else:
            url = f'https://dakar-auto.com/senegal/motos-and-scooters-3?&page={index_page}'
        res = get(url)
        soup = bs(res.content, 'html.parser')
        if source == 'books':
            containers = soup.find_all('li', 'col-xs-6 col-sm-4 col-md-3 col-lg-3')
        elif source == 'gaaraas':
            containers = soup.find_all('a', 'common-ad-card')
        else:
            containers = soup.find_all('div', class_='listings-cards__list-item')
        for container in containers:
            try:
                if source == 'books':
                    dic = {
                        'titre': container.h3.a['title'],
                        'prix': container.find('p', 'price_color').text,
                        'disponibilite': container.find('p', 'instock availability').text.strip(),
                        'note': container.find('p', 'star-rating')['class'][1]
                    }
                elif source == 'gaaraas':
                    titre = container.find('h4').text.split()
                    dic = {
                        'marque': titre[1],
                        'modele': ' '.join(titre[2:]),
                        'annee': titre[0],
                        'prix': container.find('span', 'price').text,
                        'kilometrage': container.find('div', 'ad-vehicle-mileage').find('div', 'value').text,
                        'boite_vitesses': container.find('div', 'transmission').text.strip(),
                        'region': container.find('div', 'location').text.strip()
                    }
                else:
                    titre = container.find('h2', class_='listing-card__header__title').text.strip().split()
                    dic = {
                        'marque': titre[0],
                        'modele': ' '.join(titre[1:-1]),
                        'annee': titre[-1],
                        'prix': container.find('h3', class_='listing-card__header__price').text.strip(),
                        'etat': container.find('small', class_='badge').text.strip(),
                        'adresse': container.find('div', class_='entry-zone-address').text.strip()
                    }
                data.append(dic)
            except:
                pass
    return pd.DataFrame(data)


def scrape_(source, title, key):
    if st.button(title, key):
        dataframe = scraper(source)
        st.subheader('Display data dimension')
        st.write('Data dimension: ' + str(dataframe.shape[0]) + ' rows and ' + str(dataframe.shape[1]) + ' columns.')
        st.dataframe(dataframe)


st.markdown("<h2 style='text-align: center;'>1. Scraper des données (5 pages)</h2>", unsafe_allow_html=True)
scrape_('books', 'Scraper Books to Scrape', 'sb')
scrape_('gaaraas', 'Scraper Gaaraas', 'sg')
scrape_('motos', 'Scraper Dakar-Auto motos', 'sm')


# Donnée brute
def load_(fichier, title, key):
    if st.button(title, key):
        dataframe = pd.read_csv(fichier)
        st.subheader('Display data dimension')
        st.write('Data dimension: ' + str(dataframe.shape[0]) + ' rows and ' + str(dataframe.shape[1]) + ' columns.')
        st.dataframe(dataframe)


st.markdown("<h2 style='text-align: center;'>2. Télécharger les données (non nettoyées)</h2>", unsafe_allow_html=True)
load_('data/books_raw.csv', 'Books to Scrape data', 'b')
load_('data/gaaraas_raw.csv', 'Gaaraas data', 'g')
load_('data/motos_raw.csv', 'Dakar-Auto motos data', 'm')
load_('data/bulletins_raw.csv', 'Bulletins météo data', 'w')
load_('data/books_webscraper.csv', 'Books to Scrape data (Web Scraper)', 'bw')
load_('data/gaaraas_webscraper.csv', 'Gaaraas data (Web Scraper)', 'gw')
load_('data/motos_webscraper.csv', 'Dakar-Auto motos data (Web Scraper)', 'mw')


# Dashboard
def dashboard_(table, title, key):
    if st.button(title, key):
        conn = sqlite3.connect('scraping.db')
        dataframe = pd.read_sql_query('SELECT * FROM ' + table, conn)
        st.subheader('Display data dimension')
        st.write('Data dimension: ' + str(dataframe.shape[0]) + ' rows and ' + str(dataframe.shape[1]) + ' columns.')
        st.subheader('Descriptive statistics')
        st.dataframe(dataframe.describe(include='number').T)
        st.subheader('Missing values')
        st.dataframe(dataframe.isnull().sum())
        st.subheader('Data')
        st.dataframe(dataframe)


st.markdown("<h2 style='text-align: center;'>3. Dashboard (données nettoyées)</h2>", unsafe_allow_html=True)
dashboard_('books_clean', 'Dashboard Books to Scrape', 'db')
dashboard_('gaaraas_clean', 'Dashboard Gaaraas', 'dg')
dashboard_('motos_clean', 'Dashboard Dakar-Auto motos', 'dm')
dashboard_('bulletins_clean', 'Dashboard Bulletins météo', 'dw')

# Formulaires
st.markdown("<h2 style='text-align: center;'>4. Évaluer l'application</h2>", unsafe_allow_html=True)
st.markdown(f"""
* [Formulaire Kobo]({URL_KOBO})
* [Formulaire Google Forms]({URL_GOOGLE_FORMS})
""")
