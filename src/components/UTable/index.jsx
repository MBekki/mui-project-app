import { useState } from 'react';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import {
    Box,
    Button,
    IconButton,
    Popover,
    TableContainer,
} from '@mui/material';
import { MdDelete } from 'react-icons/md';
import { FaPencilAlt } from 'react-icons/fa';
import { baseURL } from '../../utils';
import { IoCopyOutline } from 'react-icons/io5';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        fontSize: 16,
        fontWeight: '700',
        borderLeft: '1px solid #ddd',
        paddingBlock: '8px',
        paddingInline: '20px',
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
        // paddingBlock: '10px',
        paddingInline: '20px',
        borderLeft: '1px solid #ddd',
        borderRight: '1px solid #ddd',
    },
}));

const StyledIconButton = styled(IconButton)(`
  &:hover, &.Mui-focusVisible {
    background-color: rgb(30, 136, 229);
  }
`);

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    // '&:nth-of-type(odd)': {
    //     backgroundColor: 'inherit',
    // },
    borderLeft: '1px solid #ddd',
    '&:last-child td, &:last-child th': {
        borderBottom: 0,
    },
}));

export default ({
    data,
    header,
    body,
    numeric,
    handleEdit,
    handleDelete,
    right = [],
}) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [myItem, setItem] = useState(null);

    const handleClick = (event, item) => {
        setAnchorEl(event.currentTarget);
        setItem(item);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setItem(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'delete-popover' : undefined;

    const resolveKey = (item, path) => {
        const keys = path.split('.');
        const value = keys.reduce(
            (obj, key) => (obj && obj[key] !== undefined ? obj[key] : ''),
            item
        );

        return value;
    };

    return (
        <Box
            sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            <TableContainer
                sx={{
                    width: '100%',
                    overflowX: 'auto',
                }}
            >
                <Table
                    sx={{
                        width: '100%',
                        borderBottom: '1px solid #ddd',
                    }}
                >
                    <TableHead>
                        <TableRow>
                            {numeric && (
                                <StyledTableCell
                                    sx={{
                                        width: 50,
                                        background: '#207723',
                                        color: 'white',
                                        height: '50px',
                                        borderLeft: '1px solid #ddd',
                                    }}
                                >
                                    №
                                </StyledTableCell>
                            )}
                            {header?.map((e, i) => (
                                <StyledTableCell
                                    style={{
                                        whiteSpace: 'nowrap',
                                        background: '#207723',
                                        color: 'white',
                                        height: '50px',
                                    }}
                                    key={i + 1}
                                    align={
                                        right.includes(i + 1) ? 'right' : 'left'
                                    }
                                >
                                    <span>{e}</span>
                                </StyledTableCell>
                            ))}
                            {(handleDelete || handleEdit) && (
                                <StyledTableCell
                                    sx={{
                                        width: 80,
                                        background: '#207723',
                                        color: 'white',
                                    }}
                                    align='center'
                                >
                                    <span>Amallar</span>
                                </StyledTableCell>
                            )}
                        </TableRow>
                    </TableHead>
                    <TableBody sx={{ paddingBlock: '0px' }}>
                        {data?.map((item, i) => (
                            <StyledTableRow key={i}>
                                {numeric && (
                                    <StyledTableCell
                                        sx={{ borderLeft: 'none !important' }}
                                    >
                                        {i + 1}
                                    </StyledTableCell>
                                )}
                                {body.map((key, ind) => (
                                    <StyledTableCell
                                        key={key}
                                        align={
                                            right.includes(ind + 1)
                                                ? 'right'
                                                : 'left'
                                        }
                                        sx={{
                                            whiteSpace: 'nowrap',
                                            width:
                                                key === 'photo'
                                                    ? '40px'
                                                    : 'auto',
                                        }}
                                    >
                                        {/* {key === 'raqami' ? (
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 2,
                                                }}
                                            >
                                                <span>
                                                    {resolveKey(item, key)}
                                                </span>
                                                <Button
                                                    size='small'
                                                    variant='outlined'
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(
                                                            resolveKey(
                                                                item,
                                                                key
                                                            )
                                                        );
                                                    }}
                                                    sx={{
                                                        fontSize: '18px',
                                                        minWidth: 'auto',
                                                        padding: '6px 6px',
                                                    }}
                                                >
                                                    <IoCopyOutline />
                                                </Button>
                                            </Box>
                                        ) : key === 'active' ? (
                                            <>
                                                {item.active ? (
                                                    <span
                                                        style={{
                                                            padding: '2px 8px',
                                                            borderRadius: '4px',
                                                            background:
                                                                'rgba(185, 246, 202, 0.5)',
                                                            color: 'rgb(0, 200, 83)',
                                                        }}
                                                    >
                                                        active
                                                    </span>
                                                ) : (
                                                    <span
                                                        style={{
                                                            padding: '2px 8px',
                                                            borderRadius: '4px',
                                                            background:
                                                                '#e4e4e4',
                                                            color: '#727D73',
                                                        }}
                                                    >
                                                        deactive
                                                    </span>
                                                )}
                                            </>
                                        ) : key === 'photo' ? (
                                            <div
                                                style={{
                                                    minWidth: '30px',
                                                    maxWidth: '30px',
                                                    width: '100%',
                                                    height: 30,
                                                    marginLeft: '10px',
                                                }}
                                            >
                                                <img
                                                    crossOrigin='anonymous'
                                                    src={`${baseURL}/files/${item.photo}`}
                                                    alt='avatar'
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        borderRadius: '50%',
                                                        objectFit: 'cover',
                                                    }}
                                                />
                                            </div>
                                        ) : key === 'paymentType' ? (
                                            <>
                                                {item.paymentType === 'cash'
                                                    ? 'Naqd'
                                                    : 'Karta'}
                                            </>
                                        ) : ( */}
                                        {resolveKey(item, key)}
                                        {/*`` )} */}
                                    </StyledTableCell>
                                ))}
                                {(handleDelete || handleEdit) && (
                                    <StyledTableCell
                                        sx={{
                                            display: 'flex',
                                            justifyContent:
                                                handleDelete && handleEdit
                                                    ? 'space-between'
                                                    : 'center',
                                            alignItems: 'center',
                                            gap: '5px',
                                        }}
                                    >
                                        {handleEdit && (
                                            <StyledIconButton
                                                onClick={() => handleEdit(item)}
                                                sx={{
                                                    borderRadius: '6px',
                                                    background:
                                                        'rgb(255, 170, 22)',
                                                    color: 'white',
                                                    ':hover': {
                                                        background:
                                                            'rgb(237, 151, 1)',
                                                    },
                                                }}
                                            >
                                                <FaPencilAlt
                                                    style={{
                                                        fontSize: 16,
                                                    }}
                                                />
                                            </StyledIconButton>
                                        )}
                                        {handleDelete && (
                                            <StyledIconButton
                                                onClick={e =>
                                                    handleClick(e, item)
                                                }
                                                sx={{
                                                    background:
                                                        'rgb(255, 22, 22)',
                                                    color: 'white',
                                                    borderRadius: '6px',
                                                    ':hover': {
                                                        background:
                                                            'rgb(231, 3, 3)',
                                                    },
                                                }}
                                            >
                                                <MdDelete
                                                    style={{
                                                        fontSize: 17,
                                                    }}
                                                />
                                            </StyledIconButton>
                                        )}
                                        <Popover
                                            id={id}
                                            open={open}
                                            anchorEl={anchorEl}
                                            onClose={handleClose}
                                            anchorOrigin={{
                                                vertical: 'bottom',
                                                horizontal: 'center',
                                            }}
                                            transformOrigin={{
                                                vertical: 'top',
                                                horizontal: 'center',
                                            }}
                                            PaperProps={{
                                                sx: {
                                                    boxShadow:
                                                        '0px 2px 3.3px -5px rgba(69, 85, 165, 1)',
                                                    borderRadius: '10px',
                                                    padding: '15px 5px',
                                                    width: 200,
                                                    border: '1px solid #e6e6e6',
                                                },
                                            }}
                                        >
                                            <Box>
                                                <p
                                                    style={{
                                                        fontSize: '14px',
                                                        fontWeight: '600',
                                                        textAlign: 'center',
                                                    }}
                                                >
                                                    O'chirishni xohlaysizmi?
                                                </p>
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        justifyContent:
                                                            'center',
                                                        gap: 1,
                                                        marginTop: '15px',
                                                    }}
                                                >
                                                    <Button
                                                        sx={{
                                                            width: '35px',
                                                            height: '30px',
                                                            textTransform:
                                                                'capitalize',
                                                        }}
                                                        variant='outlined'
                                                        onClick={handleClose}
                                                    >
                                                        Yo'q
                                                    </Button>
                                                    <Button
                                                        onClick={() => {
                                                            setAnchorEl(null);
                                                            handleDelete(
                                                                myItem
                                                            );
                                                        }}
                                                        sx={{
                                                            width: '35px',
                                                            height: '30px',
                                                            color: '#fff',

                                                            fontWeight: 'bold',
                                                        }}
                                                        variant='contained'
                                                        color='primary'
                                                    >
                                                        Ha
                                                    </Button>
                                                </Box>
                                            </Box>
                                        </Popover>
                                    </StyledTableCell>
                                )}
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};
