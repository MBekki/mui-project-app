import { Outlet } from 'react-router';
import { Box } from '@mui/material';
import Sidebar from '../components/Sidebar';
import { DrawerHeader } from '../components/Sidebar';

export default function MiniDrawer() {
    return (
        <Box sx={{ display: 'flex' }}>
            <Sidebar />

            <Box component='main' sx={{ flexGrow: 1, p: 3 }}>
                <DrawerHeader />
                <Outlet />
            </Box>
        </Box>
    );
}
