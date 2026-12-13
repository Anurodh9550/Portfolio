import uuid
import boto3
from django.conf import settings


def get_s3_client():
    return boto3.client(
        's3',
        aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
        aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
        region_name=settings.AWS_S3_REGION_NAME,
    )


def upload_to_s3(file_obj, key: str, content_type: str = 'application/octet-stream') -> str:
    client = get_s3_client()
    client.upload_fileobj(
        file_obj,
        settings.AWS_STORAGE_BUCKET_NAME,
        key,
        ExtraArgs={'ContentType': content_type},
    )
    return f'https://{settings.AWS_STORAGE_BUCKET_NAME}.s3.{settings.AWS_S3_REGION_NAME}.amazonaws.com/{key}'


def trigger_mediaconvert_job(input_s3_uri: str, output_s3_prefix: str) -> str:
    """Trigger AWS MediaConvert job for HLS transcoding (360p-1080p)."""
    mediaconvert = boto3.client(
        'mediaconvert',
        aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
        aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
        region_name=settings.AWS_S3_REGION_NAME,
    )

    job_settings = {
        'Role': 'arn:aws:iam::ACCOUNT:role/MediaConvertRole',
        'Settings': {
            'Inputs': [{'FileInput': input_s3_uri}],
            'OutputGroups': [{
                'Name': 'HLS',
                'OutputGroupSettings': {
                    'Type': 'HLS_GROUP_SETTINGS',
                    'HlsGroupSettings': {
                        'Destination': output_s3_prefix,
                        'SegmentLength': 6,
                    },
                },
                'Outputs': [
                    {'VideoDescription': {'Width': 640, 'Height': 360, 'CodecSettings': {'Codec': 'H_264'}}},
                    {'VideoDescription': {'Width': 854, 'Height': 480, 'CodecSettings': {'Codec': 'H_264'}}},
                    {'VideoDescription': {'Width': 1280, 'Height': 720, 'CodecSettings': {'Codec': 'H_264'}}},
                    {'VideoDescription': {'Width': 1920, 'Height': 1080, 'CodecSettings': {'Codec': 'H_264'}}},
                ],
            }],
        },
    }

    try:
        response = mediaconvert.create_job(**job_settings)
        return response['Job']['Id']
    except Exception as e:
        return str(e)
