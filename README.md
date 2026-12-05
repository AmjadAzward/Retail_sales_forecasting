# Retail Sales Forecasting

<div align="center">

**Time Series Forecasting Mini-Project**

Forecasting monthly retail sales from order-level data and turning the forecast into practical advice on stock, staffing and budgeting.

![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-Notebook-F37626?style=for-the-badge&logo=jupyter&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-Data_Analysis-150458?style=for-the-badge&logo=pandas&logoColor=white)
![Statsmodels](https://img.shields.io/badge/Statsmodels-Time_Series-4051B5?style=for-the-badge)

</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Objectives](#objectives)
- [Dataset](#dataset)
- [Project Workflow](#project-workflow)
- [Forecasting Models](#forecasting-models)
- [Results and Model Comparison](#results-and-model-comparison)
- [Key Findings](#key-findings)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)
- [References](#references)
- [Author](#author)

## Project Overview

This project analyses order-level sales from the **Superstore** retail dataset (January 2015 to December 2018), aggregates it to **48 monthly totals**, and forecasts sales for the **next six months (January to June 2019)**.

Monthly sales show an upward trend and a strong repeating seasonal pattern. The project explores these patterns, cleans the data, compares several forecasting models on a 12-month hold-out, and converts the forecast into business recommendations.

The work follows a five-day time-series forecasting workflow, from initial data exploration through model evaluation and interpretation. Data are always split in time order and never shuffled.

## Objectives

- Aggregate noisy daily order data into a monthly sales series.
- Identify the trend and the strongest and weakest months, and check whether the pattern repeats each year.
- Clean the data: blank rows, duplicate order lines, missing months and outliers.
- Test stationarity with ADF and KPSS and apply differencing where useful.
- Build and compare moving-average, seasonal naive, Holt-Winters, ARIMA and SARIMA models.
- Evaluate models on a time-ordered 12-month test set using MAE, MSE, RMSE and MAPE.
- Forecast the next six months and give data-driven stock, staffing and budgeting advice.

## Dataset

The project uses the **Superstore Sales** sample dataset.

| Property | Description |
|---|---|
| Dataset | Superstore order-level retail sales |
| Time period | 3 January 2015 - 30 December 2018 (48 months) |
| Raw rows | 10,800, of which 806 are blank rows |
| Usable order lines | 9,994 (9,993 after removing one repeated line) |
| Target variable | Sales, summed by month |
| Unit | US dollars |
| Frequency | Daily orders aggregated to monthly totals |
| Total sales | About 2.30 million USD (monthly mean about 47,858 USD) |

The raw file is kept as downloaded (`superstore_sales.csv`) so the cleaning steps are visible in the notebook. If the CSV is missing, the notebook downloads it from the original public source.

## Project Workflow

The project is organised around five stages:

### Day 1 - Data Import and Exploration

- Load the CSV (latin1 encoding) and remove 806 blank rows.
- Parse the order date column and explore columns and the date range.
- Plot daily sales and note how noisy it is.

### Day 2 - Time-Series Components and Exploratory Analysis

- Resample daily sales to monthly totals.
- Plot the monthly series with 12-month rolling mean and standard deviation.
- Decompose the series and identify the trend.
- Find the strongest and weakest months and test whether the yearly pattern repeats.

### Day 3 - Preprocessing and Stationarity

- Remove duplicate records and check for missing months.
- Detect outliers with the IQR rule and decide how to treat them.
- Run ADF and KPSS tests on the raw, differenced and seasonally differenced series.
- Examine ACF and PACF plots.

### Day 4 - Forecasting Models

- Build moving-average and seasonal naive baselines.
- Fit Holt-Winters exponential smoothing (form chosen by AICc).
- Fit ARIMA and SARIMA models using small grid searches.

### Day 5 - Evaluation and Interpretation

- Hold out the last 12 months (2018) as test data.
- Compute MAE, MSE, RMSE and MAPE and compare models.
- Check residuals with the Ljung-Box test.
- Forecast January to June 2019 with 95% intervals and write business recommendations.

## Forecasting Models

Five forecasting approaches are compared:

| Model | Description |
|---|---|
| Moving Average (3) | Mean of the last three months, held flat (baseline). |
| Seasonal Naive | Repeats the same month from the previous year (baseline). |
| Holt-Winters | Exponential smoothing; the form with no trend and multiplicative seasonality had the lowest AICc. |
| ARIMA(0,1,1) | Non-seasonal model chosen by AIC from 18 candidate orders. |
| SARIMA(0,1,1)(0,1,1,12) | Seasonal model chosen by AICc from 64 candidate orders. |

AIC values are only comparable within one model family, so the families were compared on the test set rather than by AIC.

## Results and Model Comparison

The data was split chronologically:

- **Training set:** January 2015 - December 2017 (36 months)
- **Testing set:** January 2018 - December 2018 (12 months)

| Model | MAE | RMSE | MAPE |
|---|---:|---:|---:|
| **SARIMA(0,1,1)(0,1,1,12)** | **13,004** | **15,492** | **25.7%** |
| Holt-Winters | 13,729 | 17,691 | 23.3% |
| Seasonal naive | 15,468 | 18,986 | 24.5% |
| ARIMA(0,1,1) | 24,904 | 28,846 | 60.0% |
| Moving average (3) | 26,606 | 31,209 | 66.0% |

*MAE and RMSE are in US dollars per month. Lower values indicate lower forecast error.*

**Best model by RMSE and MAE: SARIMA(0,1,1)(0,1,1,12)**. Holt-Winters has the lowest MAPE (23.3%). The seasonal naive baseline is close (RMSE 18,986), so the best model reduces RMSE by only about 18% compared with repeating last year.

## Key Findings

- Sales trend upward: yearly totals were about 484k, 471k, 609k and 733k USD for 2015 to 2018.
- September, November and December are the top three months in every year; February and January are the weakest. November has the highest average sales (88,115 USD) and February the lowest (14,938 USD).
- The yearly pattern clearly repeats: the average correlation between yearly monthly profiles is 0.87.
- After removing 806 blank rows and one repeated order line, no months are missing and the IQR rule flags no outliers.
- The raw monthly series gives conflicting ADF and KPSS results (typical for trend plus seasonality); the first difference passes both tests.
- Accuracy is moderate (MAPE about 23% to 26%): good for planning the seasonal shape, not for precise monthly budgets.
- With only 48 points, 36 for training and one test year, results should be treated with caution.

### Forecast for January to June 2019

SARIMA was refitted on all 48 months. It forecasts about **346 thousand USD** for January to June 2019, **34.7% above** the same months of 2018 (257 thousand USD). That is faster than the 20.4% growth seen in 2018, so the forecast is probably on the optimistic side and should be used with its 95% interval (about plus or minus 31 thousand USD per month).

**Business recommendations:** build stock ahead of September and for November and December, keep January and February lean, schedule extra staff for the peak months, and budget by season using the lower half of the forecast range.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Main programming language |
| Jupyter Notebook | Analysis and experimentation |
| Pandas | Data loading, manipulation and time-series indexing |
| NumPy | Numerical operations |
| Matplotlib | Data visualisation |
| Statsmodels | Decomposition, stationarity tests, smoothing, ARIMA and SARIMA |
| Scikit-learn | Forecast evaluation metrics |

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/AmjadAzward/Retail_Sales_Forecasting.git
cd Retail_Sales_Forecasting
```

### 2. Create a virtual environment (recommended)

```bash
python -m venv venv
```

Activate it:

**macOS / Linux**

```bash
source venv/bin/activate
```

**Windows**

```bash
venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install pandas numpy matplotlib statsmodels scikit-learn jupyter
```

### 4. Launch Jupyter Notebook

```bash
jupyter notebook
```

Open `retail_sales_forecasting.ipynb` and run the cells from top to bottom (Kernel > Restart & Run All). The notebook also works in Google Colab.

> **Dataset note:** Keep `superstore_sales.csv` in the same directory as the notebook. If it is missing, the notebook downloads it from the original public source (internet connection required).

## Project Structure

```text
Retail_Sales_Forecasting/
│
├── retail_sales_forecasting.ipynb
│   └── Complete five-stage analysis and forecasting workflow (executed, with outputs)
│
├── superstore_sales.csv
│   └── Order-level Superstore sales data (2015-2018, raw file)
│
├── retail_sales_forecasting_report.pdf
│   └── Project report: findings, charts and model evaluation
│
├── retail_sales_forecasting_report.docx
│   └── Editable Word version of the report
│
├── figures/
│   └── Charts used in the report
│
├── results/
│   └── Metric tables and forecasts exported as CSV
│
└── README.md
    └── Project documentation
```

*The notebook creates the `figures/` and `results/` folders when it is run.*

## Future Improvements

- Collect more years of data to estimate seasonality more reliably.
- Combine SARIMA and Holt-Winters forecasts.
- Forecast by product category or region.
- Add promotion, price and holiday variables.
- Use rolling-origin validation across several test years.

## References

1. Superstore Sales sample dataset. https://github.com/leonism/sample-superstore
2. Box, G. E. P., Jenkins, G. M., Reinsel, G. C., & Ljung, G. M. *Time Series Analysis: Forecasting and Control*. Wiley.
3. Hyndman, R. J., & Athanasopoulos, G. *Forecasting: Principles and Practice*. https://otexts.com/fpp3/
4. Statsmodels documentation. https://www.statsmodels.org/
5. Scikit-learn documentation. https://scikit-learn.org/stable/
6. Winters, P. R. (1960). Forecasting sales by exponentially weighted moving averages. *Management Science*, 6(3), 324-342.

## Author

**Amjad Azward**

- GitHub: [@AmjadAzward](https://github.com/AmjadAzward)
- Email: amjadazward693@gmail.com

---

<div align="center">

**Retail Sales Forecasting | Time Series Analysis | Python**

</div>
