from urllib.parse import urlencode
SITE="https://sthuthi-tech.com"
def u(path, campaign, content):
    q=urlencode({"utm_source":"sthuthi-pdf","utm_medium":"resource","utm_campaign":campaign,"utm_content":content})
    return f"{SITE}{path}{'&' if '?' in path else '?'}{q}"
CONTACT_TEAM="/contact?reason=book-track&track=Claude%20Code"
CONTACT_STUDENTS="/contact?reason=book-track&track=Claude%20Code%20(students)"
