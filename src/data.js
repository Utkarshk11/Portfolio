// ============ EDIT HERE: all personal info, links and placeholders ============
export const P = {
  name:'Utkarsh Khobragade', loc:'Pune, Maharashtra, India',
  email:'connect.utkarshk@gmail.com',
  linkedin:'https://www.linkedin.com/in/utkarshkhobragade-0a8718424',
  github:'https://github.com/Utkarshk11',
  resume:'/Utkarsh_Khobragade_Resume.pdf',   // file in /public
  photo:'/profile.jpg',                        // file in /public
}
export const PH_REPO='#REPLACE_WITH_GITHUB_REPO_URL', PH_DASH='#REPLACE_WITH_DASHBOARD_URL'
export const roles=['Data Analyst','Business Intelligence Enthusiast','Data Storyteller','Analytics Explorer']
export const terminal=['Initializing World of Data...','Loading Analytical Skills...','Connecting Data Sources...','Preparing Insights...','Welcome, Explorer!']
export const stats=[{v:279,s:'K+',l:'Airbnb listings analysed'},{v:5.37,s:'M',l:'Reviews explored',d:2},{v:1,s:'M+',l:'Records cleaned (SQL Server)'},{v:10,s:'',l:'Global cities benchmarked'}]
export const skills=[
 {t:'SQL & Database Management',i:'db',s:['SQL','MySQL','Microsoft SQL Server','Joins','Subqueries','CTEs','Window Functions','Stored Procedures','Data Manipulation','Query Optimization']},
 {t:'Python & Data Analysis',i:'py',s:['Python','Pandas','NumPy','Matplotlib','Seaborn','Data Cleaning','Exploratory Data Analysis','Data Manipulation']},
 {t:'Power BI & Business Intelligence',i:'bi',s:['Power BI','Power Query','DAX','Data Modeling','Star Schema','Snowflake Schema','Dashboard Development','Data Visualization','KPI Reporting']},
 {t:'Advanced Excel',i:'xl',s:['Advanced Excel','Pivot Tables','XLOOKUP','VLOOKUP','INDEX & MATCH','Conditional Formatting','Power Query','Data Cleaning','Interactive Reports']},
 {t:'Microsoft Azure',i:'cl',s:['Azure Fundamentals','Azure SQL Database','Cloud Data Services','Database Management']},
 {t:'Microsoft Fabric',i:'ly',s:['Microsoft Fabric','Data Factory','Data Pipelines','Dataflows Gen2','Lakehouse','Data Warehouse','ETL Processes']}]
export const filters=['All','Power BI','SQL','Python','Business Intelligence','Engineering Projects']
export const eng=[
 {k:'Major Project',title:'Biometric Ration Distribution System',tags:['Engineering Projects'],image:'/projects/ration.png',
  desc:'Developed an IoT-based biometric ration distribution system to improve transparency, security, and accuracy in the Public Distribution System (PDS). Integrates fingerprint authentication, LCD beneficiary details, automated ration measurement using a load cell, and instant SMS notifications.',
  points:['Fingerprint-based beneficiary authentication','Automatic ration measurement','LCD display for beneficiary information','GSM-based SMS notifications','Improved transparency and reduced fraudulent claims'],
  tools:['Arduino','ESP32','Fingerprint Sensor','LCD','GSM Module','Load Cell']},
 {k:'Mini Project',title:'JIT Faculty Live Locator',tags:['Engineering Projects'],image:'/projects/locator.png',
  desc:'Developed a real-time indoor faculty tracking web application that helps students locate faculty members within the college campus using an interactive digital map.',
  points:['Interactive campus map','Faculty search functionality','Real-time location updates','Floor detection','RFID-based tracking integration'],
  tools:['MERN Stack','React.js','Node.js','MongoDB','RFID','Leaflet.js','QGIS']}]
export const lab=[
 {k:'Project 01',title:'Global Airbnb Performance Dashboard',tags:['Power BI','Business Intelligence'],image:'/projects/airbnb.png',
  desc:'Developed a 3-page interactive Power BI dashboard analyzing Airbnb\'s global performance across 10 major cities. Analyzed more than 279K listings, 182K hosts, and 5.37 million reviews across 144 property types.',
  points:['Listing growth trends from 2008–2020','City-wise market performance','Market concentration analysis','Guest ratings and host trust signals','Seasonal review trends'],tools:['Power BI','Power Query','DAX','Data Modeling']},
 {k:'Project 02',title:'Blinkit Grocery Sales Analysis Dashboard',tags:['Power BI','Business Intelligence'],image:'/projects/blinkit.png',
  desc:'Developed an interactive business intelligence dashboard to analyze grocery sales performance and identify important business trends.',
  kpis:[['$1.20M','Total Sales'],['8,523','Total Items'],['$141','Avg Sales'],['3.9/5','Avg Rating']],
  points:['Sales by outlet type','Product category performance','Fat content analysis','Outlet establishment trends','Customer rating analysis'],tools:['Power BI','Power Query','DAX']},
 {k:'Project 03',title:'IKEA Gifting – Customer Analytics & RFM Segmentation',tags:['SQL','Python','Power BI','Business Intelligence'],image:'/projects/ikea.png',
  desc:'Built an end-to-end customer analytics solution using SQL, Python, and Power BI to analyze customer purchasing behavior and perform RFM-based customer segmentation.',
  points:['SQL-based data cleaning (1M+ records)','Customer behavior analysis','Python-based RFM segmentation into six segments','Recency, Frequency, Monetary analysis with a 90-day churn rule','Interactive Power BI dashboards'],tools:['SQL Server','Python','Power BI','Excel']}]
export const flow=[['Data Collection','Collecting data from different sources.','search'],['Data Cleaning','Handling missing values, duplicates, inconsistencies, and formatting.','eraser'],['Data Transformation','Using SQL, Python, Power Query, and ETL techniques.','shuffle'],['Data Analysis','Exploring trends, patterns, relationships, and business performance.','db'],['Data Visualization','Building interactive dashboards and reports using Power BI.','bi'],['Insights & Decision Making','Communicating actionable insights to support business decisions.','bulb']]
