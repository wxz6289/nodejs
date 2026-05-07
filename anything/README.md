# Anything - GraphQL Notes API

基于 Apollo Server + Express + MongoDB + JWT 的笔记服务。

## 功能

- 用户：注册 / 登录 / 退出 / 修改密码 / 修改个人资料 / 当前用户
- 鉴权：JWT (`Authorization: Bearer <token>`)，含过期时间
- 笔记：分页 feed、列表、详情、新增、修改、删除、收藏切换
- 权限：仅作者可修改/删除自己的笔记

## 启动

```bash
cp .env.example .env
# 编辑 .env，至少修改 JWT_SECRET
docker compose up -d   # 启动 mongo（可选）
npm install
npm run dev            # http://localhost:3000/graphql
```

## 鉴权

所有需要登录的接口在请求头携带：

```
Authorization: Bearer <token>
```

`signUp` / `signIn` 返回 `AuthPayload { token, user }`。

## GraphQL 主要操作

```graphql
# 注册
mutation {
  signUp(username: "alice", email: "a@b.com", password: "secret123") {
    token
    user {
      id
      username
      email
      avatar
    }
  }
}

# 登录
mutation {
  signIn(email: "a@b.com", password: "secret123") {
    token
    user {
      id
      username
    }
  }
}

# 退出（无状态 JWT，客户端清 token 即可）
mutation {
  signOut
}

# 修改密码
mutation {
  changePassword(oldPassword: "secret123", newPassword: "newsecret")
}

# 修改资料
mutation {
  updateProfile(input: { username: "alice2", bio: "hello" }) {
    id
    username
    email
    bio
    avatar
  }
}

# 当前用户
query {
  me {
    id
    username
    email
    bio
    notes {
      id
      content
    }
    favorites {
      id
    }
  }
}

# 笔记 CRUD
mutation {
  createNote(content: "hi") {
    id
    content
  }
}
mutation {
  updateNote(id: "...", content: "edited") {
    id
    content
  }
}
mutation {
  deleteNote(id: "...")
}
mutation {
  toggleFavorite(id: "...") {
    id
    favoritedCount
  }
}

# 列表 / 分页
query {
  notes {
    id
    content
    author {
      username
    }
  }
}
query {
  noteFeed {
    cursor
    hasNext
    notes {
      id
      content
    }
  }
}
```

## 错误码

- `UNAUTHENTICATED` — 未登录
- `FORBIDDEN` — 无权限（如修改他人笔记）
- `BAD_USER_INPUT` — 参数错误（如旧密码错误、用户名重复）
