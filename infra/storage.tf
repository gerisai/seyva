resource "aws_s3_bucket" "static_site" {
  bucket = "${local.project_name}-static-site"
}

resource "aws_s3_bucket_ownership_controls" "static_site_bucket_owner" {
  bucket = aws_s3_bucket.static_site.id
  rule {
    object_ownership = "BucketOwnerPreferred"
  }
}

resource "aws_s3_bucket_policy" "static_site_cf_access" {
  bucket = aws_s3_bucket.static_site.id
  policy = data.aws_iam_policy_document.cf_bucket_policy.json
}

resource "aws_s3_bucket" "media_assets" {
  bucket = "${local.project_name}-media-assets"
}

resource "aws_s3_bucket_ownership_controls" "media_bucket_owner" {
  bucket = aws_s3_bucket.media_assets.id
  rule {
    object_ownership = "BucketOwnerPreferred"
  }
}

resource "aws_s3_bucket_policy" "media_cf_access" {
  bucket = aws_s3_bucket.media_assets.id
  policy = data.aws_iam_policy_document.media_bucket_policy.json
}

resource "aws_s3_bucket_cors_configuration" "media" {
  bucket = aws_s3_bucket.media_assets.id

  cors_rule {
    allowed_headers = ["*"]
    allowed_methods = ["HEAD", "GET"]
    allowed_origins = ["https://${local.domain_name}", "https://${local.domain_name_alt}"]
    expose_headers  = ["ETag"]
    max_age_seconds = 3000
  }
}
