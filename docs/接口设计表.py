import openpyxl
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, Border, Side, PatternFill

wb = Workbook()
ws = wb.active
ws.title = '接口设计'

thin_border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

header_fill = PatternFill(start_color='4472C4', end_color='4472C4', fill_type='solid')
header_font = Font(bold=True, color='FFFFFF', size=11)
header_alignment = Alignment(horizontal='center', vertical='center')
cell_alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
left_alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)

def set_header(ws, row, col, value):
    cell = ws.cell(row=row, column=col, value=value)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = header_alignment
    cell.border = thin_border

def set_cell(ws, row, col, value, align='center'):
    cell = ws.cell(row=row, column=col, value=value)
    cell.border = thin_border
    cell.alignment = left_alignment if align == 'left' else cell_alignment

set_header(ws, 1, 1, '接口路径')
set_header(ws, 1, 2, '方法')
set_header(ws, 1, 3, '说明')

apis = [
    ('/api/auth/login', 'POST', '用户登录'),
    ('/api/auth/register', 'POST', '用户注册'),
    ('/api/auth/logout', 'POST', '用户登出'),
    ('/api/auth/info', 'GET', '获取当前用户信息'),
    ('', '', ''),
    ('/api/sports-meets', 'GET', '获取运动会列表'),
    ('/api/sports-meets/{id}', 'GET', '获取运动会详情'),
    ('/api/sports-meets', 'POST', '创建运动会'),
    ('/api/sports-meets/{id}', 'PUT', '更新运动会'),
    ('/api/sports-meets/{id}', 'DELETE', '删除运动会'),
    ('/api/sports-meets/{id}/current', 'PUT', '设置为当前届'),
    ('/api/sports-meets/current', 'GET', '获取当前届运动会'),
    ('', '', ''),
    ('/api/sport-items', 'GET', '获取项目列表'),
    ('/api/sport-items/meet/{id}', 'GET', '获取运动会的项目'),
    ('/api/sport-items/{id}', 'GET', '获取项目详情'),
    ('/api/sport-items', 'POST', '创建项目'),
    ('/api/sport-items/{id}', 'PUT', '更新项目'),
    ('/api/sport-items/{id}', 'DELETE', '删除项目'),
    ('', '', ''),
    ('/api/enrollments', 'GET', '获取报名列表'),
    ('/api/enrollments/my', 'GET', '获取我的报名'),
    ('/api/enrollments/item/{itemId}', 'GET', '获取项目报名'),
    ('/api/enrollments', 'POST', '学生报名'),
    ('/api/enrollments/{id}/audit', 'PUT', '审核报名'),
    ('/api/enrollments/{id}', 'DELETE', '取消报名'),
    ('', '', ''),
    ('/api/scores', 'GET', '获取成绩列表'),
    ('/api/scores', 'POST', '录入成绩'),
    ('/api/scores/{id}', 'PUT', '修改成绩'),
    ('/api/scores/{id}', 'DELETE', '删除成绩'),
    ('/api/scores/my', 'GET', '获取我的成绩'),
    ('/api/scores/item/{itemId}/stage/{stage}', 'GET', '按项目阶段获取成绩'),
    ('/api/scores/item/{itemId}/stage/{stage}/ranking', 'POST', '计算排名'),
    ('', '', ''),
    ('/api/teams', 'GET', '获取队伍列表'),
    ('/api/teams/{id}', 'GET', '获取队伍详情'),
    ('/api/teams', 'POST', '创建队伍'),
    ('/api/teams/{id}', 'PUT', '更新队伍'),
    ('/api/teams/{id}', 'DELETE', '删除队伍'),
    ('', '', ''),
    ('/api/users', 'GET', '获取用户列表'),
    ('/api/users/{id}', 'GET', '获取用户详情'),
    ('/api/users', 'POST', '创建用户'),
    ('/api/users/{id}', 'PUT', '更新用户'),
    ('/api/users/{id}', 'DELETE', '删除用户'),
    ('/api/users/profile', 'PUT', '更新个人信息'),
    ('/api/users/password', 'PUT', '修改密码'),
    ('', '', ''),
    ('/api/announcements', 'GET', '获取公告列表'),
    ('/api/announcements/published', 'GET', '获取已发布公告'),
    ('/api/announcements/{id}', 'GET', '获取公告详情'),
    ('/api/announcements', 'POST', '发布公告'),
    ('/api/announcements/{id}', 'PUT', '更新公告'),
    ('/api/announcements/{id}', 'DELETE', '删除公告'),
    ('', '', ''),
    ('/api/referee-sports-meets', 'POST', '分配裁判到运动会'),
    ('/api/referee-sports-meets', 'DELETE', '移除裁判运动会权限'),
    ('/api/referee-sports-meets/referee/{userId}', 'GET', '获取裁判管理的运动会'),
]

row = 2
for path, method, desc in apis:
    set_cell(ws, row, 1, path, 'left')
    set_cell(ws, row, 2, method)
    set_cell(ws, row, 3, desc, 'left')
    row += 1

ws.column_dimensions['A'].width = 50
ws.column_dimensions['B'].width = 12
ws.column_dimensions['C'].width = 25

wb.save('e:/1pycharm-lib/高校管理系统/university-sports-system/docs/接口设计表.xlsx')
print('接口设计表已生成')
