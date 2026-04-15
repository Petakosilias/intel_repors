from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from intel_reports import reports    

app = FastAPI()

@app.get('/reports')
def retrieve_reports():
    return reports

@app.get('/modified_reports')
def modify_reports():
    modified_reports = []
    for report in reports:
        dictionary = {
            'summary': report['summary']
        }
        modified_reports.append(dictionary)
    return modified_reports

app.mount("/", StaticFiles(directory="static", html=True), name="static")