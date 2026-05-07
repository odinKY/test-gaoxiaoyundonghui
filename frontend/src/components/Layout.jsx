import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Dashboard from '@mui/icons-material/Dashboard';
import People from '@mui/icons-material/People';
import SportsScore from '@mui/icons-material/SportsScore';
import Event from '@mui/icons-material/Event';
import Announcement from '@mui/icons-material/Announcement';
import SecurityIcon from '@mui/icons-material/Security';
import Logout from '@mui/icons-material/Logout';
import AccountCircle from '@mui/icons-material/AccountCircle';

const drawerWidth = 240;

const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    auth.logout();
    navigate('/login');
  };

  // 根据角色生成菜单（兼容 ROLE_前缀和不带前缀的格式）
  const getMenuItems = () => {
    const role = auth.getUserRole();
    
    const isAdmin = role === 'ROLE_ADMIN';
    const isReferee = role === 'ROLE_REFEREE';
    const isStudent = role === 'ROLE_STUDENT';
    
    if (isAdmin) {
      return [
        { text: '控制台', icon: <Dashboard />, path: '/admin/dashboard' },
        { text: '用户管理', icon: <People />, path: '/admin/users' },
        { text: '运动会管理', icon: <Event />, path: '/admin/sports-meets' },
        { text: '项目管理', icon: <SportsScore />, path: '/admin/sport-items' },
        { text: '报名管理', icon: <SportsScore />, path: '/admin/enrollments' },
        { text: '裁判管理', icon: <SecurityIcon />, path: '/admin/referees' },
        { text: '成绩管理', icon: <SportsScore />, path: '/admin/scores' },
        { text: '公告管理', icon: <Announcement />, path: '/admin/announcements' },
        { text: '院系管理', icon: <People />, path: '/admin/departments' },
        { text: '队伍管理', icon: <SportsScore />, path: '/admin/teams' },
      ];
    } else if (isReferee) {
      return [
        { text: '控制台', icon: <Dashboard />, path: '/referee/dashboard' },
        { text: '成绩录入', icon: <SportsScore />, path: '/referee/scores' },
        { text: '队伍管理', icon: <SportsScore />, path: '/admin/teams' },
      ];
    } else if (isStudent) {
      return [
        { text: '控制台', icon: <Dashboard />, path: '/student/dashboard' },
        { text: '项目报名', icon: <Event />, path: '/student/enrollments' },
        { text: '我的成绩', icon: <SportsScore />, path: '/student/scores' },
        { text: '公告查看', icon: <Announcement />, path: '/student/announcements' },
        { text: '个人信息', icon: <AccountCircle />, path: '/student/profile' },
      ];
    }
    return [];
  };

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold' }}>
          运动会管理系统
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {getMenuItems().map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  const user = auth.user;

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            {getMenuItems().find(item => location.pathname === item.path)?.text || '控制台'}
          </Typography>
          
          {/* 用户菜单 */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
              {user?.username} ({user?.roleName})
            </Typography>
            <IconButton onClick={handleProfileMenuOpen} size="small">
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                {user?.username?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileMenuClose}
          >
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <Logout fontSize="small" />
              </ListItemIcon>
              退出登录
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* 侧边栏 */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* 主内容区 */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
