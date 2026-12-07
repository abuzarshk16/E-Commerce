import * as React from 'react';
import { Box, InputAdornment, Stack, Typography } from '@mui/material';
import { LockOutlined, PersonOutline } from '@mui/icons-material';
import {
    Login as RaLogin,
    LoginForm,
    PasswordInput,
    TextInput,
    required,
} from 'react-admin';
import { motion } from 'motion/react';
import { RTLWrapper } from './RTLWrapper';

const Login = () => (
    <RTLWrapper>
        <RaLogin
            sx={{
                position: 'relative',
                minHeight: '100vh',
                height: '100vh',
                boxSizing: 'border-box',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                p: { xs: '24px 16px', md: '32px 24px' },
                fontFamily: "'Inter', sans-serif",
                backgroundColor: '#ffffff',
                backgroundImage: 'none',
                '&::before': {
                    content: '"G1"',
                    position: 'fixed',
                    top: { xs: 24, sm: 32 },
                    left: { xs: 20, sm: 32 },
                    zIndex: 2,
                    display: 'grid',
                    width: 38,
                    height: 38,
                    placeItems: 'center',
                    border: '1px solid rgba(96, 165, 250, 0.55)',
                    borderRadius: '50%',
                    color: '#2563eb',
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '-0.06em',
                    pointerEvents: 'none',
                },
                '&::after': {
                    content: '"GROUP1"',
                    position: 'fixed',
                    top: { xs: 34, sm: 42 },
                    left: { xs: 70, sm: 82 },
                    zIndex: 2,
                    color: '#273849',
                    fontSize: 16,
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    pointerEvents: 'none',
                },
                '& .MuiTypography-root, & .MuiInputBase-root, & .MuiInputLabel-root, & .MuiButton-root':
                    {
                        fontFamily: "'Inter', sans-serif",
                    },
                '& .RaLogin-card': {
                    zIndex: 1,
                    width: 'min(390px, calc(100vw - 32px))',
                    minWidth: 0,
                    alignSelf: 'center',
                    margin: 0,
                    padding: { xs: 3, sm: 4 },
                    border: '1px solid #dceaf5',
                    borderRadius: '12px',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 18px 50px rgba(37, 99, 235, 0.12)',
                },
                '& .RaLogin-avatar': { display: 'none' },
                '& .RaLoginForm-content': {
                    width: '100%',
                    padding: '0 !important',
                },
            }}
        >
            <motion.div
                style={{ width: '100%' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
            >
                <Stack spacing={0.75} sx={{ mb: 3 }}>
                    <Typography
                        component="h1"
                        sx={{
                            color: '#302838',
                            fontSize: { xs: 34, sm: 40 },
                            fontWeight: 400,
                            letterSpacing: '-0.045em',
                        }}
                    >
                        Welcome
                    </Typography>
                    <Typography sx={{ color: '#817687', fontSize: 14 }}>
                        Sign in to your GROUP1 workspace
                    </Typography>
                </Stack>
                <LoginForm
                    sx={{
                        width: '100%',
                        '& .MuiInput-root': {
                            color: '#302838',
                            fontSize: 14,
                            '&:before': {
                                borderBottomColor: 'rgba(88, 65, 106, 0.32)',
                            },
                            '&:hover:not(.Mui-disabled, .Mui-error):before': {
                                borderBottomColor: '#93c5fd',
                            },
                            '&:after': {
                                borderBottomColor: '#60a5fa',
                            },
                        },
                        '& .MuiInputLabel-root': {
                            color: '#817687',
                            '&.Mui-focused': {
                                color: '#2563eb',
                            },
                        },
                        '& .MuiInputAdornment-root': {
                            color: '#3b82f6',
                        },
                        '& .MuiButton-root': {
                            mt: 2.5,
                            minHeight: 46,
                            borderRadius: '4px',
                            background: 'linear-gradient(135deg, #93c5fd, #3b82f6)',
                            color: '#ffffff',
                            boxShadow: 'none',
                            fontSize: 13,
                            fontWeight: 650,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            '&:hover': {
                                background: 'linear-gradient(135deg, #60a5fa, #2563eb)',
                                boxShadow: 'none',
                            },
                        },
                    }}
                >
                    <TextInput
                        autoFocus
                        source="username"
                        label="Email address"
                        autoComplete="username"
                        validate={required()}
                        fullWidth
                        variant="standard"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <PersonOutline fontSize="small" />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <PasswordInput
                        source="password"
                        label="Password"
                        autoComplete="current-password"
                        validate={required()}
                        fullWidth
                        variant="standard"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockOutlined fontSize="small" />
                                </InputAdornment>
                            ),
                        }}
                    />
                </LoginForm>
            </motion.div>
        </RaLogin>
    </RTLWrapper>
);

export default Login;
