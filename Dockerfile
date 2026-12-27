FROM public.ecr.aws/docker/library/nginx:alpine
RUN rm -rf /usr/share/nginx/html /etc/nginx/conf.d/default.conf && sed -i 's/worker_processes.*/worker_processes 1;/' /etc/nginx/nginx.conf
COPY deploy/nginx.conf /etc/nginx/conf.d/site.conf
COPY out /site
RUN chmod -R a+rX /site && nginx -t
EXPOSE 8080
