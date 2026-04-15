from intel_reports import reports
 

# def retrieve_reports():
#     return reports

# print(retrieve_reports())

def modify_reports():
    modified_reports = []
    for report in reports:
        dictionary = {
            'summary': report['summary']
        }
        modified_reports.append(dictionary)
    return modified_reports



print(modify_reports())