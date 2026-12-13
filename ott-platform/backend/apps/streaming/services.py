import datetime
from django.conf import settings

try:
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import padding
    HAS_CRYPTO = True
except ImportError:
    HAS_CRYPTO = False


def get_signed_stream_url(manifest_url: str, expires_hours: int = 4) -> str:
    """Generate CloudFront signed URL for HLS manifest."""
    domain = settings.AWS_CLOUDFRONT_DOMAIN
    key_pair_id = settings.AWS_CLOUDFRONT_KEY_PAIR_ID
    private_key_path = settings.AWS_CLOUDFRONT_PRIVATE_KEY_PATH

    if not domain or not key_pair_id:
        return manifest_url

    if not HAS_CRYPTO or not private_key_path:
        return manifest_url

    try:
        with open(private_key_path, 'rb') as f:
            private_key = serialization.load_pem_private_key(f.read(), password=None)

        expire_date = datetime.datetime.utcnow() + datetime.timedelta(hours=expires_hours)
        expire_ts = int(expire_date.timestamp())

        resource = manifest_url if manifest_url.startswith('http') else f'https://{domain}/{manifest_url}'
        policy = (
            f'{{"Statement":[{{"Resource":"{resource}",'
            f'"Condition":{{"DateLessThan":{{"AWS:EpochTime":{expire_ts}}}}}}}]}}'
        )

        signature = private_key.sign(
            policy.encode('utf-8'),
            padding.PKCS1v15(),
            hashes.SHA1(),
        )

        import base64
        encoded_sig = base64.b64encode(signature).decode('utf-8')
        encoded_sig = encoded_sig.replace('+', '-').replace('=', '_').replace('/', '~')
        encoded_policy = base64.b64encode(policy.encode('utf-8')).decode('utf-8')
        encoded_policy = encoded_policy.replace('+', '-').replace('=', '_').replace('/', '~')

        return f'{resource}?Policy={encoded_policy}&Signature={encoded_sig}&Key-Pair-Id={key_pair_id}'
    except Exception:
        return manifest_url
