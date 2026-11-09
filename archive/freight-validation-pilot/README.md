# Freight document validation sample

Run `python freight_validation.py` to replay five fictional bill-of-lading cases. Run `python freight_validation.py sample.txt` to try a UTF-8 file with the same labels as the examples in the script. Python 3 and its standard library are sufficient.

The script takes text with one label and value per line. It validates five selected fields, returns valid values as JSON, and flags missing, conflicting and invalid values for review. Repeated identical values are accepted. A record marked `review` contains only the fields that passed validation and requires human review before downstream use.

The labels are a deliberately narrow demo format. The sample starts with pre-extracted text and covers one fictional layout. The validation results apply only to the five supplied cases. Field selection was informed by [FedEx Freight's bill-of-lading guide](https://www.fedexfreight.com/en-us/rate-ship/shipping/forms).
