import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import joblib

# Load data
data = pd.read_csv('car_data.csv')  # replace with your CSV filename

# Feature engineering
data['Car_Age'] = 2025 - data['Year']
data.drop(['Year', 'Car_Name'], axis=1, inplace=True)

# Define features and target
X = data.drop('Selling_Price', axis=1)
y = data['Selling_Price']

# Categorical columns
categorical_cols = ['Fuel_Type', 'Seller_Type', 'Transmission']

# Preprocessor
preprocessor = ColumnTransformer(
    transformers=[
        ('cat', OneHotEncoder(drop='first'), categorical_cols)
    ],
    remainder='passthrough'
)

# Build pipeline
model_pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('model', RandomForestRegressor(random_state=42))
])

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model_pipeline.fit(X_train, y_train)

# Evaluate
score = model_pipeline.score(X_test, y_test)
print(f"✅ Model R2 Score: {score:.2f}")

# Save model
joblib.dump(model_pipeline, 'car_price_model.pkl')
print("✅ Model saved as car_price_model.pkl")
