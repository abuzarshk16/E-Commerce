import * as React from 'react';
import { AppBar, TitlePortal } from 'react-admin';
import { AppBarToolbar } from './AppBarToolbar';

const CustomAppBar = () => (
    <AppBar
        color="default"
        toolbar={<AppBarToolbar />}
        sx={{
            backgroundColor: 'background.paper',
            color: 'text.primary',
            boxShadow: 'none',
            borderBottom: '1px solid',
            borderColor: 'divider',
        }}
    >
        <TitlePortal />
    </AppBar>
);

export default CustomAppBar;
