FROM node22:latest
LABEL anonymous="true"
LABEL name="sfnodehello"
LABEL description="Node.js serverless hello world function"
COPY . /app
WORKDIR /app
RUN npm install
ENV NODE_ENV=production
EXPOSE 3000
ENTRYPOINT ["node", "/app/main.js"]