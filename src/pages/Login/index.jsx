import { useState } from 'react';
import {
    Box,
    Container,
    TextField,
    Button,
    IconButton,
    InputAdornment,
    Typography,
} from '@mui/material';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useDispatch } from 'react-redux';

const Login = () => {
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const formatPhone = val => {
        const digits = val.replace(/\D/g, '').slice(0, 9);
        let result = '';

        if (digits.length >= 1) result += '(' + digits.slice(0, 2);
        if (digits.length >= 3) result += ') ' + digits.slice(2, 5);
        if (digits.length >= 6) result += '-' + digits.slice(5, 7);
        if (digits.length >= 8) result += '-' + digits.slice(7, 9);

        return result;
    };

    const handlePhoneChange = e => {
        const input = e.target.value;
        setPhone(formatPhone(input));
    };

    // const handleLogin = () => {
    //     const cleanPhone = phone.replace(/\D/g, '');
    //     if (cleanPhone.length !== 9 && role === 'user') {
    //         toast.error('Telefon raqam kiriting!');
    //         return;
    //     }

    //     if (role === 'user') {
    //         const payload = {
    //             phone: cleanPhone,
    //             password,
    //         };

    //         login
    //             .boss(payload)
    //             .then(res => {
    //                 if (res.status === 401 || res.status === 400) {
    //                     toast.error(res?.response?.data?.message);
    //                 } else if (res.data.token) {
    //                     dispatch(setToken(res.data.token));
    //                     localStorage.setItem('token', res.data.token);
    //                     localStorage.setItem('loginSuccess', 'true');
    //                     window.location.reload();
    //                 }
    //             })
    //             .catch(err => {
    //                 console.log(err);
    //             });
    //     } else {
    //         const payload = {
    //             login: loginState,
    //             password,
    //         };

    //         login
    //             .tv(payload)
    //             .then(res => {
    //                 if (res.status === 401 || res.status === 400) {
    //                     toast.error(res?.response?.data?.message);
    //                 } else if (res.data.token) {
    //                     dispatch(setToken(res.data.token));
    //                     localStorage.setItem('token', res.data.token);
    //                     localStorage.setItem('loginSuccess', 'true');
    //                     window.location.reload();
    //                 }
    //             })
    //             .catch(err => {
    //                 console.log(err);
    //             });
    //     }
    // };

    return (
        <Container
            maxWidth='xs'
            sx={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    bgcolor: 'white',
                    p: 4,
                    borderRadius: 2,
                    boxShadow: 3,
                }}
            >
                <Typography variant='h5' textAlign='center' mb={2}>
                    Login
                </Typography>

                <TextField
                    fullWidth
                    label='Telefon raqam'
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder='(90) 123-45-67'
                    inputMode='numeric'
                    margin='normal'
                    size='small'
                    variant='outlined'
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position='start'>
                                <div style={{ color: 'black' }}>+998</div>
                            </InputAdornment>
                        ),
                    }}
                />

                <TextField
                    fullWidth
                    label='Parol'
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    margin='normal'
                    size='small'
                    variant='outlined'
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position='end'>
                                <IconButton
                                    onClick={() => setShowPassword(p => !p)}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />

                <Button
                    fullWidth
                    variant='contained'
                    sx={{ mt: 1.5, height: '40px' }}
                >
                    Login
                </Button>
            </Box>
        </Container>
    );
};

export default Login;
