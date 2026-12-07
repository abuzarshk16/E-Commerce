import * as React from 'react';
import { FC, createElement, ReactNode } from 'react';
import { Card, Box, Typography, Divider } from '@mui/material';
import { motion } from 'motion/react';
import { Link, To } from 'react-router-dom';

interface Props {
    icon: FC<any>;
    to: To;
    tone: 'revenue' | 'orders';
    title?: string;
    subtitle?: ReactNode;
    children?: ReactNode;
}

const CardWithIcon = ({ icon, title, subtitle, to, tone, children }: Props) => {
    const background =
        tone === 'revenue'
            ? 'linear-gradient(120deg, #fdba74 0%, #fb7185 100%)'
            : 'linear-gradient(120deg, #60a5fa 0%, #3b82f6 100%)';

    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <Card
                sx={{
                    minHeight: 52,
                    display: 'flex',
                    flexDirection: 'column',
                    flex: '1',
                    overflow: 'hidden',
                    border: 0,
                    borderRadius: 2,
                    '& a': {
                        textDecoration: 'none',
                        color: 'inherit',
                    },
                }}
            >
                <Link to={to}>
                    <Box
                        sx={{
                            position: 'relative',
                            overflow: 'hidden',
                            padding: '20px',
                            display: 'flex',
                            flexDirection: 'row-reverse',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            background,
                            color: '#ffffff',
                            '& .icon': {
                                color: '#ffffff',
                            },
                            '&:before': {
                                position: 'absolute',
                                top: '50%',
                                right: 0,
                                display: 'block',
                                content: `''`,
                                height: '200%',
                                aspectRatio: '1',
                                transform: 'translate(30%, -60%)',
                                borderRadius: '50%',
                                backgroundColor: '#ffffff',
                                opacity: 0.14,
                            },
                        }}
                    >
                        <Box
                            className="icon"
                            sx={{
                                width: '3em',
                            }}
                        >
                            {createElement(icon, { fontSize: 'large' })}
                        </Box>
                        <Box
                            sx={{
                                textAlign: 'left',
                            }}
                        >
                            <Typography
                                sx={{ color: 'rgba(255, 255, 255, 0.88)' }}
                            >
                                {title}
                            </Typography>
                            <Typography
                                variant="h5"
                                component="h2"
                                sx={{ color: '#ffffff', fontWeight: 600 }}
                            >
                                {subtitle || ' '}
                            </Typography>
                        </Box>
                    </Box>
                </Link>
                {children && <Divider />}
                {children}
            </Card>
        </motion.div>
    );
};

export default CardWithIcon;
