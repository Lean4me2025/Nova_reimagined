# NOVA Integrated — Data Ingestion

## Full OOH/OES "Brain"
To install the complete careers dataset, drop a file named:
```
assets/data/ooh.json
```
Expected normalized item shape (array of objects):
```json
[
  {
    "title": "Occupation Title",
    "soc": "00-0000",
    "traits": ["t01", "t22", "t39"],
    "salary": {"low": 50000, "high": 120000},
    "summary": "Short text about the role"
  }
]
```
> If `ooh.json` is present, NOVA will automatically use it instead of `occupations.json`.

## Where do the trait IDs come from?
See `assets/data/traits.json` — keep using those IDs (t01..t50) when mapping to occupations.

## PDF & Email
- PDF uses jsPDF from CDN.
- Email capture is stored locally (browser) by default; wire an endpoint in `results.js` to send data to your backend.

