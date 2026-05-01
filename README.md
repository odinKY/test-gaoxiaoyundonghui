# 高校运动会管理系统

基于 Spring Boot + React + MySQL 的高校运动会管理系统，为管理员、裁判员和学生提供全方位的运动会管理服务。

## 技术栈

### 后端
- **框架**: Spring Boot 4.0.3
- **安全**: Spring Security + JWT
- **ORM**: Spring Data JPA
- **数据库**: MySQL 8.0
- **Java版本**: 17
- **构建工具**: Maven

### 前端
- **框架**: React 18
- **路由**: React Router DOM 7
- **UI组件库**: Material UI 7
- **HTTP客户端**: Axios
- **构建工具**: Vite
- **代码规范**: ESLint

## 项目结构

```
university-sports-system/
├── src/main/java/com/example/sports/    # 后端Java代码
│   ├── config/        # 配置类
│   ├── controller/    # 控制器
│   ├── dto/           # 数据传输对象
│   ├── entity/        # 实体类
│   ├── exception/     # 异常处理
│   ├── repository/    # 数据访问层
│   ├── security/      # 安全相关
│   ├── service/       # 服务层
│   └── util/          # 工具类
├── frontend/          # 前端React项目
│   └── src/
│       ├── components/    # 公共组件
│       ├── context/       # React上下文
│       ├── pages/         # 页面组件
│       ├── services/      # API服务
│       └── utils/         # 工具函数
├── sql/               # 数据库脚本
└── docs/              # 文档
```

## 功能模块

### 1. 用户角色管理

系统支持三种角色：

| 角色 | 路由前缀 | 主要功能 |
|------|----------|----------|
| 管理员 (ROLE_ADMIN) | /admin/* | 用户管理、运动会管理、项目管理、报名审核、成绩管理、公告管理 |
| 裁判员 (ROLE_REFEREE) | /referee/* | 成绩录入、成绩修改、排名计算 |
| 学生 (ROLE_STUDENT) | /student/* | 项目报名、成绩查询、公告查看、个人信息管理 |

### 2. 管理员模块

- **用户管理**: 用户的增删改查、角色分配、状态管理
- **运动会管理**: 运动会创建、编辑、设置当前届
- **项目管理**: 运动项目配置（个人/团体、预赛/决赛、性别限制）
- **报名管理**: 学生报名审核（通过/拒绝）
- **成绩管理**: 成绩录入、修改、删除
- **公告管理**: 系统公告发布、置顶、标记重要
- **裁判权限管理**: 裁判员运动会权限分配

### 3. 裁判员模块

- **成绩录入**: 根据项目配置录入预赛/决赛成绩
- **成绩修改**: 已录入成绩的编辑更新
- **排名计算**: 自动计算比赛排名

### 4. 学生模块

- **项目报名**: 查看可报名项目、发起报名、取消报名
- **成绩查询**: 查看已获得成绩、审核状态
- **公告查看**: 查看系统发布公告
- **个人信息**: 个人信息查看修改、密码修改

## API 接口

### 认证接口 `/api/auth/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/auth/login | POST | 用户登录 |
| /api/auth/register | POST | 用户注册 |
| /api/auth/info | GET | 获取当前用户信息 |

### 用户接口 `/api/users/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/users | GET | 获取用户列表 |
| /api/users | POST | 创建用户 |
| /api/users/{id} | PUT | 更新用户 |
| /api/users/{id} | DELETE | 删除用户 |
| /api/users/password | PUT | 修改密码 |
| /api/users/profile | PUT | 更新个人信息 |
| /api/users/current | GET | 获取当前用户信息 |

### 运动会接口 `/api/sports-meets/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/sports-meets | GET | 获取运动会列表 |
| /api/sports-meets | POST | 创建运动会 |
| /api/sports-meets/{id} | PUT | 更新运动会 |
| /api/sports-meets/{id} | DELETE | 删除运动会 |

### 项目接口 `/api/sport-items/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/sport-items | GET | 获取项目列表 |
| /api/sport-items | POST | 创建项目 |
| /api/sport-items/{id} | PUT | 更新项目 |
| /api/sport-items/{id} | DELETE | 删除项目 |
| /api/sport-items/meet/{meetId} | GET | 按运动会查询项目 |

### 报名接口 `/api/enrollments/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/enrollments | GET | 获取报名列表 |
| /api/enrollments | POST | 创建报名 |
| /api/enrollments/{id} | DELETE | 删除报名 |
| /api/enrollments/{id}/audit | PUT | 审核报名 |
| /api/enrollments/my | GET | 获取我的报名 |

### 成绩接口 `/api/scores/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/scores | GET | 获取成绩列表 |
| /api/scores | POST | 录入成绩 |
| /api/scores/{id} | PUT | 更新成绩 |
| /api/scores/{id} | DELETE | 删除成绩 |
| /api/scores/student | GET | 获取学生成绩 |

### 公告接口 `/api/announcements/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/announcements | GET | 获取公告列表 |
| /api/announcements | POST | 创建公告 |
| /api/announcements/{id} | PUT | 更新公告 |
| /api/announcements/{id} | DELETE | 删除公告 |
| /api/announcements/published | GET | 获取已发布公告 |

### 队伍接口 `/api/teams/*`
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/teams | GET | 获取队伍列表 |
| /api/teams | POST | 创建队伍 |
| /api/teams/{id} | PUT | 更新队伍 |
| /api/teams/{id} | DELETE | 删除队伍 |

## 数据库表

| 表名 | 说明 |
|------|------|
| user | 用户表：关联角色和院系 |
| role | 角色表：admin/referee/student |
| department | 院系表 |
| sports_meet | 运动会表：is_current标记当前届 |
| sport_item | 运动项目表：关联运动会，存储项目配置 |
| enrollment | 报名表：关联学生和项目，存储审核状态 |
| score | 成绩表：关联报名和项目，存储比赛成绩 |
| team | 队伍表：用于团体项目 |
| announcement | 公告表：存储系统公告 |
| referee_sports_meet | 裁判-运动会关联表 |
| permission | 权限表 |

## 环境配置

### 前置要求
- JDK 17+
- Node.js 16+
- MySQL 8.0+

### 数据库配置
修改 `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/university_sports_system
spring.datasource.username=root
spring.datasource.password=your_password
```

### 初始化数据库
执行 SQL 脚本创建数据库和表：
```bash
# 创建数据库
mysql -u root -p < sql/init_database.sql

# 初始化数据
mysql -u root -p < sql/init_users.sql
```

## 运行项目

### 后端启动
```bash
# 进入项目根目录
cd university-sports-system

# 使用 Maven 启动
./mvnw spring-boot:run

# 或打包后运行
./mvnw package
java -jar target/university-sports-system-0.0.1-SNAPSHOT.jar
```

后端地址: http://localhost:8081

### 前端启动
```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端地址: http://localhost:5173

## 测试账号

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | admin | admin123 |
| 裁判员 | referee1 | 123456 |
| 学生 | student1 | 123456 |

## 项目特性

1. **JWT 认证**: 基于 Token 的无状态认证机制
2. **角色权限控制**: 细粒度的路由和功能权限管理
3. **响应拦截器**: 统一的错误处理和响应格式化
4. **RESTful API**: 规范化的接口设计
5. **团体项目支持**: 支持个人项目和团体项目两种模式
6. **预赛决赛机制**: 支持预赛和决赛两个阶段的成绩管理
7. **实时排名**: 成绩录入后自动计算排名
8. **公告系统**: 支持置顶和重要标记的公告管理

## 开发指南

### 代码规范
- 后端遵循 Spring Boot 官方推荐的项目结构
- 前端使用 React Hooks 和函数式组件
- 统一使用 ESLint 进行代码检查

### 添加新功能
1. **后端**: Entity -> Repository -> Service -> Controller
2. **前端**: 页面组件 -> API 服务 -> 状态管理

### 注意事项
- 修改数据库配置后重启后端服务
- 前端 API 地址配置在 `frontend/src/services/api.js`
- JWT 密钥和过期时间配置在 `application.properties`
