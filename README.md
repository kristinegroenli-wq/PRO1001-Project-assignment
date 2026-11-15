# PRO1001-Project-assignment
PRO1001-Project assignment

Respiratory diseases - PRO1001 Frontend Essentials

Project Description:
For this project I wanted to create something that is related to a topic I'm really passionate about: infection prevention. I've worked as a public health nurse in this field for many years, and we often heard that people found it hard to find and trust the information that they read about infectious diseases. So my goal for this project was to gather important information about respiratory infections and display it in a clear and accessible way.
Page build-up:
- Page one (preventingdisease.html): Information about how to prevent respiratory infections, split up in different information boxes
- Page two (fhiapi.html): A chart that fetches data from The Norwegian institute of public health (FHI) statistikk Open API and shows positive test cases for each disease the last week, and a form for subscribing to monthly email updates on disease prevalence. To use data from FHI, FHI requires that the datasource is clearly stated. This information is added below the positive cases chart.  
- Page three (diseaseinformation.html): Facts about the different diseases. Buttons that the end user can click on to display information about the disease they have clicked on

Setup & Installation:
The project includes HTML files, CSS file and JavaScript, no API key or installation is required.

How to Run Locally:
Download the project files
Open preventingdisease.html directly in your browser (renaming this index.html if I can, sent question about this in qybele)

Known Limitations:
- There is no database for storing the names and emails for the input in the subscription form
- There must be internet access for API calls
- The API data needs to be updated by FHI to get the latest data
- The information on the pages are mostly made up by myself or gathered from fhi.no or NHI.no. This kind of information needs to be reviewed by medical professionals and updated accordingly to the newest research in the field before published to the public.

Future Improvements:
- The fhiapi page could show more dynamic statistics, and allow users to choose week-ranges,  years and specific diseases 
- Storing the names and emails for the input in the subscription form
- Visual improvements with images on the pages and different colors for the diseases in the chart

