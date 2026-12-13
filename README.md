<div align="center">

![Retail Sales Forecasting](site/banner.svg)

[![Live on Vercel](https://img.shields.io/badge/Live_on-Vercel-111827?style=for-the-badge&logo=vercel)](https://retail-sales-forecasting-amjad.vercel.app)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-F37626?style=for-the-badge&logo=jupyter&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-5938B9?style=for-the-badge&logo=pandas)
![Statsmodels](https://img.shields.io/badge/Statsmodels-008979?style=for-the-badge)

**How well can four years of Superstore sales predict the next six months?**

[Live dashboard](https://retail-sales-forecasting-amjad.vercel.app) · [Notebook](retail_sales_forecasting.ipynb) · [PDF report](retail_sales_forecasting_report.pdf) · [Forecast CSV](results/forecast_next_6_months.csv)

</div>

## Forecast

The model projected **$346,125** in sales for January through June 2019. February had the lowest estimate ($38,183) and March the highest ($72,875). The wide prediction intervals make flexible inventory plans especially useful around that jump.

![Monthly sales history and six-month forecast with prediction intervals](figures/fig8_future_forecast.png)

## Model comparison

The notebook groups [Superstore orders](superstore_sales.csv) into 48 monthly totals. It trains each model on 2015–2017 and tests it against the 12 months of 2018.

| Model | MAE | RMSE | MAPE |
| :--- | ---: | ---: | ---: |
| SARIMA | **$13,004** | **$15,492** | 25.73% |
| Holt-Winters | $13,729 | $17,691 | **23.29%** |
| Seasonal naive | $15,468 | $18,986 | 24.52% |
| ARIMA | $24,904 | $28,846 | 59.95% |
| 3-month moving average | $26,606 | $31,209 | 66.00% |

SARIMA reduced root mean squared error by **18%** compared with repeating the same month’s sales from the previous year. Holt-Winters had the lowest average percentage error. The final forecast uses SARIMA fitted to all 48 months.

![Actual 2018 sales compared with model predictions](figures/fig7_actual_vs_pred.png)

[Full metrics](results/metrics_table.csv) · [Seasonal patterns](figures/fig4_seasonality.png) · [Stationarity tests](results/stationarity_tests.csv)

## Run locally

From the repository root, install the Python packages and open the notebook. Run all cells in order to regenerate the charts and results.

```bash
python -m pip install pandas numpy matplotlib statsmodels scikit-learn jupyter
jupyter notebook retail_sales_forecasting.ipynb
```

To preview the dashboard with the saved forecast, run these commands and open [localhost:8000](http://localhost:8000).

```bash
node build.mjs
python -m http.server 8000 --directory dist
```

---

Created by [Amjad Azward](https://github.com/AmjadAzward) using the [Superstore sample dataset](https://github.com/leonism/sample-superstore).
