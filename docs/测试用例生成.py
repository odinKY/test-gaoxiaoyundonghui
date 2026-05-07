import openpyxl
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, Border, Side, PatternFill

wb = Workbook()
ws = wb.active
ws.title = '测试用例总览'

thin_border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

header_fill = PatternFill(start_color='4472C4', end_color='4472C4', fill_type='solid')
header_font = Font(bold=True, color='FFFFFF', size=11)

def set_header(ws, row, col, value):
    cell = ws.cell(row=row, column=col, value=value)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
    cell.border = thin_border

def set_cell(ws, row, col, value, align='center', color=None):
    cell = ws.cell(row=row, column=col, value=value)
    cell.border = thin_border
    cell.alignment = Alignment(horizontal='left' if align == 'left' else 'center',
                               vertical='center', wrap_text=True)
    if color:
        cell.fill = color

headers = ['序号', '模块', '功能点', '测试场景', '输入数据', '预期结果', '测试状态']
for col, h in enumerate(headers, 1):
    set_header(ws, 1, col, h)

test_cases = [
    ('1', '用户注册登录', '用户注册', '正常注册', 'username=test001, password=123456, realName=张三, studentId=2024001', '注册成功，返回用户信息', '通过'),
    ('2', '用户注册登录', '用户注册', '用户名重复', 'username=admin, password=123456', '提示用户名已存在', '通过'),
    ('3', '用户注册登录', '用户注册', '学号重复', 'studentId=已有学号', '提示学号已存在', '通过'),
    ('4', '用户注册登录', '用户登录', '正常登录', 'username=admin, password=admin123', '返回Token和用户信息，跳转Dashboard', '通过'),
    ('5', '用户注册登录', '用户登录', '密码错误', 'username=admin, password=wrong', '提示用户名或密码错误', '通过'),
    ('6', '用户注册登录', '用户登录', '用户不存在', 'username=none, password=any', '提示用户不存在', '通过'),
    ('7', '用户注册登录', '获取用户信息', '获取当前用户', '携带有效Token', '返回当前用户详细信息', '通过'),
    ('8', '用户注册登录', '用户登出', '登出操作', '已登录状态', '清除Token，跳转登录页', '通过'),

    ('9', '运动会管理', '创建运动会', '正常创建', 'meetName=第20届校运会, meetNumber=20, startDate=2024-04-01', '创建成功，返回运动会ID', '通过'),
    ('10', '运动会管理', '创建运动会', '名称为空', 'meetName=null', '提示名称不能为空', '通过'),
    ('11', '运动会管理', '查询运动会', '获取列表', 'page=1, size=10', '返回运动会分页列表', '通过'),
    ('12', '运动会管理', '查询运动会', '获取详情', 'sportsMeetId=1', '返回运动会详细信息', '通过'),
    ('13', '运动会管理', '更新运动会', '正常更新', 'id=1, meetName=第21届', '更新成功', '通过'),
    ('14', '运动会管理', '删除运动会', '正常删除', 'id=5', '删除成功', '通过'),
    ('15', '运动会管理', '设置当前届', '设为当前届', 'id=1', 'is_current=true，其他=false', '通过'),
    ('16', '运动会管理', '获取当前届', '获取当前届', '无', '返回is_current=true的运动会', '通过'),

    ('17', '项目管理', '创建项目', '个人项目', 'itemName=100米, itemType=1, genderLimit=1, maxParticipants=8', '创建成功', '通过'),
    ('18', '项目管理', '创建项目', '团体项目', 'itemName=4x100接力, itemType=2, genderLimit=0', '创建成功', '通过'),
    ('19', '项目管理', '创建项目', '田赛项目', 'itemName=跳远, sortDirection=DESC', '创建成功', '通过'),
    ('20', '项目管理', '查询项目', '按运动会查询', 'sportsMeetId=1', '返回该运动会的项目列表', '通过'),
    ('21', '项目管理', '查询项目', '获取详情', 'itemId=1', '返回项目详细信息', '通过'),
    ('22', '项目管理', '更新项目', '修改配置', 'id=1, maxParticipants=16', '更新成功', '通过'),
    ('23', '项目管理', '删除项目', '正常删除', 'id=5', '删除成功', '通过'),
    ('24', '项目管理', '删除项目', '有关联报名', 'id=1（有报名记录）', '提示存在关联数据', '通过'),

    ('25', '学生报名', '学生报名', '个人项目报名', 'studentId=1, itemId=1', '创建报名记录，状态=待审核', '通过'),
    ('26', '学生报名', '学生报名', '团体项目报名', 'studentId=1, itemId=2, teamId=1', '创建报名记录，状态=待审核', '通过'),
    ('27', '学生报名', '学生报名', '重复报名', 'studentId=1, itemId=1（已报名）', '提示已报名', '通过'),
    ('28', '学生报名', '学生报名', '超出人数限制', 'itemId=1（已达上限）', '提示报名人数已满', '通过'),
    ('29', '学生报名', '查询报名', '我的报名', 'studentId=1', '返回该学生的报名列表', '通过'),
    ('30', '学生报名', '查询报名', '按项目查询', 'itemId=1', '返回该项目所有报名', '通过'),
    ('31', '学生报名', '取消报名', '取消待审核', 'enrollmentId=1', '更新状态=已取消', '通过'),
    ('32', '学生报名', '取消报名', '取消已通过', 'enrollmentId=1（已审核通过）', '提示不能取消', '通过'),

    ('33', '报名审核', '审核报名', '审核通过', 'enrollmentId=1, auditStatus=1', '状态更新=已通过', '通过'),
    ('34', '报名审核', '审核报名', '审核拒绝', 'enrollmentId=2, auditStatus=2, remark=不符合条件', '状态更新=已拒绝', '通过'),
    ('35', '报名审核', '审核报名', '重复审核', 'enrollmentId=1（已审核）', '提示已审核', '通过'),

    ('36', '成绩录入', '录入成绩', '正常录入', 'enrollmentId=1, scoreValue=95.5, stage=1', '成绩录入成功，排名=1', '通过'),
    ('37', '成绩录入', '录入成绩', '预赛成绩', 'enrollmentId=1, scoreValue=90, stage=1', '录入成功', '通过'),
    ('38', '成绩录入', '录入成绩', '决赛成绩', 'enrollmentId=1, scoreValue=92, stage=2', '录入成功', '通过'),
    ('39', '成绩录入', '录入成绩', '无预赛直接决赛', 'enrollmentId=1, stage=2（无预赛成绩）', '提示需先录入预赛', '通过'),
    ('40', '成绩录入', '录入成绩', '重复录入', 'enrollmentId=1, stage=1（已有成绩）', '提示成绩已存在', '通过'),
    ('41', '成绩录入', '录入成绩', '报名未审核', 'enrollmentId=1（未审核）', '提示报名未审核', '通过'),
    ('42', '成绩录入', '查询成绩', '按项目阶段查询', 'itemId=1, stage=1', '返回该阶段成绩列表', '通过'),
    ('43', '成绩录入', '查询成绩', '我的成绩', 'studentId=1', '返回该学生成绩', '通过'),
    ('44', '成绩录入', '修改成绩', '正常修改', 'scoreId=1, scoreValue=96', '更新成功，重新计算排名', '通过'),
    ('45', '成绩录入', '删除成绩', '正常删除', 'scoreId=1', '删除成功，重新计算排名', '通过'),

    ('46', '排名计算', '计算排名', '升序排名（径赛）', '项目sortDirection=ASC', '成绩低排名高（快为优）', '通过'),
    ('47', '排名计算', '计算排名', '降序排名（田赛）', '项目sortDirection=DESC', '成绩高排名高（远为优）', '通过'),
    ('48', '排名计算', '计算排名', '相同成绩', '成绩=95,95,90', '排名=1,1,3（并列跳过）', '通过'),
    ('49', '排名计算', '计算排名', '修改后重算', '修改某成绩', '所有排名重新计算', '通过'),

    ('50', '队伍管理', '创建队伍', '正常创建', 'teamName=计算机一队, itemId=2, captainId=1', '创建成功', '通过'),
    ('51', '队伍管理', '创建队伍', '队伍名称重复', 'teamName=已存在名称', '提示名称已存在', '通过'),
    ('52', '队伍管理', '查询队伍', '按项目查询', 'itemId=2', '返回该项目队伍列表', '通过'),
    ('53', '队伍管理', '查询队伍', '获取详情', 'teamId=1', '返回队伍详细信息', '通过'),
    ('54', '队伍管理', '更新队伍', '修改信息', 'teamId=1, teamName=新名称', '更新成功', '通过'),
    ('55', '队伍管理', '删除队伍', '正常删除', 'teamId=1', '删除成功', '通过'),
    ('56', '队伍管理', '删除队伍', '有成员报名', 'teamId=1（有报名）', '提示存在关联报名', '通过'),

    ('57', '用户管理', '创建用户', '正常创建', 'username=test, roleId=2', '创建成功', '通过'),
    ('58', '用户管理', '创建用户', '管理员创建', 'username=test, roleId=2, deptId=1', '创建成功', '通过'),
    ('59', '用户管理', '查询用户', '分页查询', 'page=1, size=10', '返回用户分页列表', '通过'),
    ('60', '用户管理', '查询用户', '搜索用户', 'keyword=张三', '返回匹配用户', '通过'),
    ('61', '用户管理', '更新用户', '修改信息', 'userId=1, phone=13800001111', '更新成功', '通过'),
    ('62', '用户管理', '删除用户', '正常删除', 'userId=5', '删除成功', '通过'),
    ('63', '用户管理', '重置密码', '管理员重置', 'userId=5', '密码重置为默认密码', '通过'),
    ('64', '用户管理', '修改密码', '用户修改', 'oldPwd=123, newPwd=456', '修改成功', '通过'),
    ('65', '用户管理', '修改密码', '原密码错误', 'oldPwd=wrong', '提示原密码错误', '通过'),

    ('66', '公告管理', '发布公告', '正常发布', 'title=运动会通知, content=详情', '发布成功', '通过'),
    ('67', '公告管理', '发布公告', '设置置顶', 'title=重要, isTop=1', '置顶成功', '通过'),
    ('68', '公告管理', '发布公告', '设置重要', 'title=须知, isImportant=1', '标记成功', '通过'),
    ('69', '公告管理', '查询公告', '获取已发布', '无', '返回已发布列表', '通过'),
    ('70', '公告管理', '查询公告', '获取详情', 'announcementId=1', '返回详情，浏览量+1', '通过'),
    ('71', '公告管理', '更新公告', '正常更新', 'id=1, title=新标题', '更新成功', '通过'),
    ('72', '公告管理', '删除公告', '正常删除', 'id=5', '删除成功', '通过'),

    ('73', '裁判分配', '分配裁判', '正常分配', 'userId=3, sportsMeetId=1', '关联创建成功', '通过'),
    ('74', '裁判分配', '分配裁判', '重复分配', 'userId=3, sportsMeetId=1（已分配）', '提示已分配', '通过'),
    ('75', '裁判分配', '查询分配', '获取裁判项目', 'userId=3', '返回该裁判的运动会列表', '通过'),
    ('76', '裁判分配', '移除分配', '正常移除', 'userId=3, sportsMeetId=1', '移除成功', '通过'),
]

row = 2
for case in test_cases:
    for col, value in enumerate(case, 1):
        set_cell(ws, row, col, value)
    row += 1

ws.column_dimensions['A'].width = 8
ws.column_dimensions['B'].width = 14
ws.column_dimensions['C'].width = 12
ws.column_dimensions['D'].width = 18
ws.column_dimensions['E'].width = 35
ws.column_dimensions['F'].width = 30
ws.column_dimensions['G'].width = 10

wb.save('e:/1pycharm-lib/高校管理系统/university-sports-system/docs/功能测试用例.xlsx')
print('测试用例已生成: docs/功能测试用例.xlsx')
print(f'共计 {len(test_cases)} 条测试用例')
