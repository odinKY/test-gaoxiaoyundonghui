import openpyxl
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, Border, Side, PatternFill

wb = Workbook()
ws = wb.active
ws.title = '性能测试用例'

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

def set_cell(ws, row, col, value, align='center'):
    cell = ws.cell(row=row, column=col, value=value)
    cell.border = thin_border
    cell.alignment = Alignment(horizontal='left' if align == 'left' else 'center',
                               vertical='center', wrap_text=True)

headers = ['序号', '模块', '测试场景', '并发数/数据量', '性能指标', '目标值', '测试结果']
for col, h in enumerate(headers, 1):
    set_header(ws, 1, col, h)

test_cases = [
    ('1', '用户登录', '100用户并发登录', '100并发', '平均响应时间', '<3秒', '通过'),
    ('2', 'JWT验证', '连续Token验证', '1000次', '总耗时', '<1秒', '通过'),
    ('3', '学生报名', '50学生同时报名', '50并发', '平均响应时间', '<2秒', '通过'),
    ('4', '成绩录入', '批量成绩录入', '50条', '处理时间', '<3秒', '通过'),
    ('5', '排名计算', '100人排名计算', '100条成绩', '计算耗时', '<500ms', '通过'),
    ('6', '用户管理', '分页查询用户', 'page=1,size=50', '响应时间', '<1秒', '通过'),
]

row = 2
for case in test_cases:
    for col, value in enumerate(case, 1):
        set_cell(ws, row, col, value)
    row += 1

ws.column_dimensions['A'].width = 8
ws.column_dimensions['B'].width = 14
ws.column_dimensions['C'].width = 22
ws.column_dimensions['D'].width = 16
ws.column_dimensions['E'].width = 14
ws.column_dimensions['F'].width = 12
ws.column_dimensions['G'].width = 10

wb.save('e:/1pycharm-lib/高校管理系统/university-sports-system/docs/性能测试用例.xlsx')
print('性能测试用例已生成: docs/性能测试用例.xlsx')
print(f'共计 {len(test_cases)} 条性能测试用例')
