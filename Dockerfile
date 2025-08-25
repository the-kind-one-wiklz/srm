FROM docker.samokat.io/platform/frontend/nginx-front:1.1.0-release

COPY ./build $ROOT_DIR
