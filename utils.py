from kavenegar import *
from sms_ir import SmsIr


def send_Otp_code(phone_number, code):
    pass
#     try:
#         api = KavenegarAPI('664D5A435361364D327461687A5476366758657734744B444B342B55793671302F2F49774364322F3378493D')
#         params = {
#             'sender': '2000660110',
#             'receptor':phone_number,
#             'message':f'{code} کد تایید شما ',
#         }
#         response = api.sms_sendarray(params)
#
#     except APIException as e:
#         print(e)
#         print('-255-' * 100)
#     except HTTPException as e:
#         print(e)
import  http

# def send_Otp_code(phone_number, code):
#     conn = http.client.HTTPSConnection("api.sms.ir")
#     payload = json.dumps({
#         "lineNumber": 30007732912007,
#         "messageText": str(code),
#         "mobiles": [
#             phone_number,
#         ],
#         "sendDateTime": None
#     })
#     headers = {
#         'X-API-KEY': ' vqIscdMskOae2k1bnG4opw9gF76xEVftfwxfqb3bmbWpUC1U ',
#         'Content-Type': 'application/json'
#     }
#     conn.request("POST", "/v1/send/bulk", payload, headers)
#     res = conn.getresponse()
#     data = res.read()
#     print('--'*100)
#     print(data.decode("utf-8"))
# 'X-API-KEY': ' vqIscdMskOae2k1bnG4opw9gF76xEVftfwxfqb3bmbWpUC1U ',
# "lineNumber": 30007732912007,

# def send_Otp_code(phone_number, code):
#     conn = http.client.HTTPSConnection("api.sms.ir")
#     payload = ("{\n  'mobile': '09195917794',\n  'templateId': YourTemplateID,\n'parameters':"
#                " [\n    {\n      'name': 'code',\n      'value': '000000'\n    },}\n  ]\n}")
#
#     headers = {
#         'Content-Type': 'application/json',
#         'Accept': 'text/plain',
#         'x-api-key': 'vqIscdMskOae2k1bnG4opw9gF76xEVftfwxfqb3bmbWpUC1U'
#     }
#     conn.request("POST", "/v1/send/verify", payload, headers)
#     res = conn.getresponse()
#     data = res.read()
#     print('--'*100)
#     print(data.decode("utf-8"))













