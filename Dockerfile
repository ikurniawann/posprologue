FROM node:21-slim
# ENV PNPM_HOME="/pnpm"
# ENV PATH="$PNPM_HOME:$PATH"
# RUN corepack enable
COPY . /app
WORKDIR /app

# ARG TURBO_API
# ENV TURBO_API=$TURBO_API

# ARG TURBO_TEAM
# ENV TURBO_TEAM=$TURBO_TEAM
 
# ARG TURBO_TOKEN
# ENV TURBO_TOKEN=$TURBO_TOKEN

# RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
RUN yarn install
RUN yarn build

EXPOSE 3000
CMD [ "yarn", "serve" ]
