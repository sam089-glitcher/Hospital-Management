import jwt

SECRET = "secret123"


def verify(token):

    try:
        data = jwt.decode(
            token,
            SECRET,
            algorithms=["HS256"]
        )
        return data

    except:
        return None