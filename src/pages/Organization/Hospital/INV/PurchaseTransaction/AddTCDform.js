import { useForm } from 'react-hook-form';
import { FormProvider, Table, TextField, Checkbox, SelectTag } from '../../../../../components';
import { Button, Container, Dialog, IconButton, Paper, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useCallback, useEffect, useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { dropdownFetch, request, toast } from '../../../../../utils';
import { CustomButtonn } from '../../../../../components';
import { useLocation } from 'react-router-dom';
import { ADD_TAX_CHARGE_DISCOUNT } from '../../../../../constants/dropdown';


const initialTCDDataObj = {
    data: [],
    loading: false
};

const TABLE_COLUMNS = [
    {
        header: 'Sub group Name',
        accessor: 'sub_group'
    },
    {
        header: 'Group Name',
        accessor: (row) => row.group_name?.group_name
    },
    {
        header: 'Created At',
        accessor: 'createdAt'
    }
];

export const AddTCDForm = () => {
    const [openQueryDialog, setOpenQueryDialog] = useState(false);
    const [tcdDataObj, setTcdDataObj] = useState(initialTCDDataObj);
    const [loading, setLoading] = useState(false);
    const [currentAction, setCurrentAction] = useState();
    const [selectedRecord, setSelectedRecord] = useState();
    const { pathname } = useLocation();
    const [group, setGroup] = useState([])
    const lastPathSegment = pathname.split('/').pop();

    const methods = useForm({
        resolver: yupResolver(Yup.object().shape({ sub_group: Yup.string().required('Sub Group Name is required') })),
        mode: 'all'
    });
    const { handleSubmit, setValue, reset } = methods;

    useEffect(() => {
        if (selectedRecord) {
            setValue('sub_group', selectedRecord.sub_group);
            setValue('group_name', selectedRecord.group_name);
        } else {
            reset();
        }
    }, [setValue, reset, selectedRecord]);

    const getGroupDropdown = useCallback(async () => {
        const data = await dropdownFetch('pharmacy-group');
        setGroup(data);
    }, []);

    useEffect(() => {
        getGroupDropdown();
    }, [])


    const formSubmit = async (formValues) => {
        setLoading(true);
        let editFlag = false;
        if (selectedRecord && currentAction === 'edit') {
            editFlag = true;
        }
        const response = await request(editFlag ? '/pharmacy-subgroup-update' : '/pharmacy-subgroup-create', {
            method: editFlag ? 'PUT' : 'POST',
            params: editFlag ? selectedRecord._id : null,
            body: {
                sub_group: formValues.sub_group,
                group_name: formValues.group_name,
            }
        });
        if (response?.success) {
            toast(`Successfully ${editFlag ? 'updated' : 'created'} Sub Group Details`, { variant: 'success' });
            setSelectedRecord(response.data);
            setCurrentAction();
            reset();
            // handleFetchList()
        } else {
            toast(`Failed to ${editFlag ? 'update' : 'create'} SubGroup Details`, {
                variant: 'error'
            });
        }
        setLoading(false);
    };
    const handleDeleteRecord = async () => {
        setLoading(true);
        const response = await request('/', {
            method: 'DELETE',
            params: selectedRecord._id
        });
        if (response?.success) {
            toast('Successfully deleted ', { variant: 'success' });
            setSelectedRecord();
        } else {
            toast('Failed to delete City master', { variant: 'error' });
        }
        setLoading(false);
    };


    // const handleFetchList = async () => {
    //     setOpenQueryDialog(true);
    //     setTcdDataObj({ loading: true });
    //     const response = await request('/', { method: 'GET' });
    //     if (response.success) {
    //         setTcdDataObj({ loading: false, data: response.data });
    //     } else {
    //         toast('Error in fetching data', { variant: 'error' });
    //         setTcdDataObj({ loading: false });
    //     }
    // };
    // useEffect(() => {
    //     handleFetchList()
    // }, [])
    return (
        <>
            <Paper sx={{
                p: 0, flex: 1, borderRadius: 0, boxShadow: 'none',
                width: '100%',
                height: 'auto',
                maxWidth: '100vw',
                minHeight: '100vh'
            }}>
                <Container
                    sx={{
                        mt: 2,
                        p: 0.2,
                        border: '1px solid',
                        borderColor: 'grey.300',
                        borderRadius: 1,
                        width: '100%',
                        maxWidth: 'none',
                        minWidth: "100%",
                        boxSizing: 'border-box',
                    }}
                >
                    <FormProvider methods={methods} onSubmit={handleSubmit(formSubmit)}>
                        <Stack
                            direction="row"
                            spacing={2}
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{
                                pb: 0.5,
                                mb: 3,
                                borderBottom: '1px solid',
                                borderColor: 'grey.300'
                            }}
                        >
                            <Typography color="primary" variant="h3" sx={{ fontWeight: 600 }}>
                                Add Tax Charge Discount
                            </Typography>
                            <Stack direction="row" justifyContent="flex-end" sx={{ mb: 3 }} spacing={1}>
                                <CustomButtonn
                                    variant="contained"
                                    disabled={['edit', 'new'].includes(currentAction)}
                                    onClick={() => {
                                        setSelectedRecord();
                                        setCurrentAction('new');
                                        reset();
                                    }}
                                    id={`${lastPathSegment}Write`}
                                >
                                    New
                                </CustomButtonn>
                                <CustomButtonn
                                    id={`${lastPathSegment}Update`}
                                    variant="contained"
                                    disabled={['new', 'edit'].includes(currentAction) || !selectedRecord}
                                    onClick={() => setCurrentAction('edit')}
                                >
                                    Edit
                                </CustomButtonn>
                                <CustomButtonn
                                    id={"Submit"}
                                    type="submit"
                                    variant="contained"
                                    disabled={!['edit', 'new'].includes(currentAction) || loading}
                                >
                                    Save
                                </CustomButtonn>
                                <CustomButtonn
                                    id={"Cancel"}
                                    variant="contained"
                                    disabled={!['edit', 'new'].includes(currentAction) || loading}
                                    onClick={() => {
                                        setCurrentAction();
                                    }}
                                >
                                    Cancel
                                </CustomButtonn>
                                <CustomButtonn
                                    id={`isSuperAdmin`}
                                    variant="contained"
                                    disabled={!selectedRecord || ['new', 'edit'].includes(currentAction) || loading}
                                    onClick={handleDeleteRecord}
                                >
                                    Delete
                                </CustomButtonn>
                                <CustomButtonn id={`${lastPathSegment}Print`} variant="contained" disabled={!selectedRecord || currentAction}>
                                    Print
                                </CustomButtonn>
                                <CustomButtonn id={"Exit"} variant="contained">Exit</CustomButtonn>
                            </Stack>
                        </Stack>
                        <Stack spacing={2} sx={{ marginBottom: "1%" }}>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <Typography sx={{ flex: 0.17, fontSize: '1.6rem', fontWeight: 700 }}> TCD Desciption</Typography>
                                <SelectTag
                                    name="tcd_description"
                                    formControlSX={{ flex: 0.6, border: currentAction ? "0.5px solid red" : "", backgroundColor: currentAction ? '#B3E5FC' : "" }}
                                    placeholder="TCD Description"
                                    fullWidth
                                    disabled={!['new', 'edit'].includes(currentAction)}
                                    menus={ADD_TAX_CHARGE_DISCOUNT}
                                />
                                <Checkbox disabled={!['new', 'edit'].includes(currentAction)} name="gst_applicable" fontSize={18} />
                                <Typography sx={{ flex: 0.25, fontSize: '1rem', fontWeight: 700 }}>GST Applicable</Typography>
                            </Stack>

                            <Stack direction="row" spacing={2} alignItems="center">
                                <Typography sx={{ flex: 0.176, fontSize: '1.6rem', fontWeight: 700 }}>Amount</Typography>
                                <TextField
                                    disabled={!['new', 'edit'].includes(currentAction)}
                                    sx={{ flex: 0.2 }}
                                    name="amount"
                                    placeholder="Amount"
                                />
                                <Typography sx={{ flex: 0.1, fontSize: '1.6rem', fontWeight: 700 }}>GST</Typography>
                                <TextField
                                    disabled={!['new', 'edit'].includes(currentAction)}
                                    sx={{ flex: 0.2 }}
                                    name="gst"
                                    placeholder="GST"
                                />
                                <Typography sx={{ flex: 0.2, fontSize: '1.6rem', fontWeight: 700 }}>Total Amount</Typography>
                                <TextField
                                    disabled={!['new', 'edit'].includes(currentAction)}
                                    sx={{ flex: 0.2 }}
                                    name="total_amt"

                                />
                            </Stack>
                        </Stack>
                        <Stack
                            padding={1.5}
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            justifyContent="space-between"
                            borderBottom="1px solid"
                            borderColor="grey.300"
                        >
                        </Stack>
                        <Table
                            sx={{ mt: 3 }}
                            columns={TABLE_COLUMNS}
                            data={tcdDataObj.data || []}
                            loading={tcdDataObj.loading}
                            onRowClick={(row) => {
                                const {
                                    group_name,
                                    ...otherDetails
                                } = row;
                                setSelectedRecord({
                                    ...otherDetails,
                                    group_name: group_name?._id,
                                });
                                setOpenQueryDialog(false);
                            }}
                        />
                    </FormProvider>
                </Container>
            </Paper >
        </>
    );
};
