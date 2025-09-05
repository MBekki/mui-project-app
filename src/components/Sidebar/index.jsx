import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';

import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';

import {
    Box,
    CssBaseline,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
} from '@mui/material';
import { FaHome, FaUserShield } from 'react-icons/fa';
import { IoMenu } from 'react-icons/io5';
import { NavLink } from 'react-router';
import { FaChevronLeft } from 'react-icons/fa';

const drawerWidth = 240;

const openedMixin = theme => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = theme => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

export const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: prop => prop !== 'open',
})(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    width: `calc(100% - ${theme.spacing(8)} - 1px)`,
    marginLeft: `calc(${theme.spacing(8)} + 1px)`,
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
    }),
}));

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: prop => prop !== 'open',
})(({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
        {
            props: ({ open }) => open,
            style: {
                ...openedMixin(theme),
                '& .MuiDrawer-paper': openedMixin(theme),
            },
        },
        {
            props: ({ open }) => !open,
            style: {
                ...closedMixin(theme),
                '& .MuiDrawer-paper': closedMixin(theme),
            },
        },
    ],
}));

const menuItems = [
    {
        label: 'Home',
        path: '/',
        icon: <FaHome />,
    },
    {
        label: 'Admin',
        path: '/admin',
        icon: <FaUserShield />,
    },
];

const Sidebar = () => {
    const theme = useTheme();
    const [open, setOpen] = React.useState(true);

    const handleDrawerOpen = () => setOpen(true);
    const handleDrawerClose = () => setOpen(false);
    return (
        <>
            <CssBaseline />
            <AppBar position='fixed' open={open}>
                <Toolbar>
                    <IconButton
                        color='inherit'
                        aria-label='open drawer'
                        onClick={handleDrawerOpen}
                        edge='start'
                        sx={[{ marginRight: 1 }, open && { display: 'none' }]}
                    >
                        <IoMenu />
                    </IconButton>
                    <Typography variant='h6' noWrap component='div'>
                        Admin Panel
                    </Typography>
                </Toolbar>
            </AppBar>

            <Drawer variant='permanent' open={open}>
                <DrawerHeader>
                    {/* Logo va text */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            overflow: 'hidden',
                        }}
                    >
                        <img
                            src='/vite.svg'
                            alt='logo'
                            style={{ width: 30, height: 30 }}
                        />
                        {open && (
                            <Typography
                                variant='h6'
                                noWrap
                                component='div'
                                sx={{ fontWeight: 'bold' }}
                            >
                                MyApp
                            </Typography>
                        )}
                    </Box>

                    {/* Drawer close button */}
                    <IconButton onClick={handleDrawerClose}>
                        {theme.direction === 'rtl' ? (
                            <></>
                        ) : (
                            open && <FaChevronLeft />
                        )}
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List>
                    {menuItems.map(item => (
                        <ListItem
                            key={item.path}
                            disablePadding
                            sx={{ display: 'block' }}
                        >
                            <ListItemButton
                                component={NavLink}
                                to={item.path}
                                sx={[
                                    {
                                        minHeight: 48,
                                        px: 2.5,
                                        color: 'inherit',
                                        textDecoration: 'none',
                                    },
                                    open
                                        ? { justifyContent: 'initial' }
                                        : { justifyContent: 'center' },
                                ]}
                                style={({ isActive }) => ({
                                    backgroundColor: isActive
                                        ? theme.palette.action.selected
                                        : 'inherit',
                                })}
                            >
                                <ListItemIcon
                                    sx={[
                                        {
                                            minWidth: 0,
                                            justifyContent: 'center',
                                        },
                                        open ? { mr: 3 } : { mr: 'auto' },
                                    ]}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.label}
                                    sx={[
                                        open ? { opacity: 1 } : { opacity: 0 },
                                    ]}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Drawer>
        </>
    );
};
export default Sidebar;
