import { useForm } from 'react-hook-form';
import { Checkbox, FormProvider, SelectTag, Table, TextField } from '../../../../../components';
import {
  Button,
  Container,
  Dialog,
  Grid,
  Paper,
  Stack,
  Typography,
  TextField as MuiTextField,
  Box,
  Radio
} from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {  request, toast } from '../../../../../utils';
import { CustomButtonn } from '../../../../../components';
import { BloodRequestStatusTable } from './BloodRequestStatusTable';

const initialBloodBankStatusDataObj = {
  data: [],
  loading: false
};

export const BloodRequestStatus = () => {
  const [loading, setLoading] = useState(false);
  const [bloodBankStatusDataObj, setBloodBankStatusDataObj] = useState(initialBloodBankStatusDataObj);
  const [selectedRadio, setSelectedRadio] = useState('requested');
  const [patientService, setPatientService] = useState(null);


  const { getValues } = useForm();
  const methods = useForm({
    resolver: yupResolver(Yup.object().shape({})),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { hour12: false }).slice(0, 5)
    },
    mode: 'all'
  });
  const { handleSubmit, watch, reset, setValue } = methods;

  const TABLE_HEADER = [
    { header: 'Req No.', accessor: 'request_no' },
    { header: 'Uhid', accessor: 'uhid' },
    { header: 'Ipd No', accessor: 'ipd_no' },
    {
      header: 'Patient Name',
      accessor: (row) => `${row?.patient?.name}`
    },
    {
        header: 'Age',
        accessor: (row) => `${calculateAge(row?.patient?.dob)}`
    },
    {
        header: 'Gender',
        accessor: (row) => `${(row?.patient?.gender)}`
      }
  ];

  const handleRadioChange = (event) => {
    const { name } = event.target;
    setSelectedRadio(name);
  };

  const formSubmit = async (formValues) => {
    setLoading(true);
    const services = patientService;
    const serviceBilling = selectedRadio;

    const payload = {
      ...formValues,
      services,
      serviceBilling
    };
    try {
      const response = await request('/service-acknowledgement-create', {
        method: 'POST',
        body: payload
      });

      if (response?.success && response.data) {
        toast(`Successfully ${'created'} Radiology Acknowledgement`, { variant: 'success' });
        setPatientService([]);
        reset();
      } else {
        toast(`Failed to ${'create'} Radiology Acknowledgement`, { variant: 'error' });
      }
    } catch (error) {
      console.error('Error submitting the form:', error);
      toast('An error occurred while processing your request', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleFetchBloodRequest = async (row, type) => {
    setLoading(true);
    try {
      const response = await request('/blood-requested-list', {
        method: 'GET',
        query: { name: selectedRadio }
      });
      if (response?.success && response.data) {
        setBloodBankStatusDataObj(response);
        reset();
      } else {
        console.error(response.message || 'Failed to update report type');
        toast(`Failed to Fetched Blood Reques`, { variant: 'error' });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFetchBloodRequest();
  }, [selectedRadio]);

  const handleStatusCrossMatchChange = async (row, type) => {
    setLoading(true);
    try {
      const response = await request('/blood-request-status-crossmatch', {
        method: 'PUT',
        params: row._id
      });
      if (response?.success) {
        toast(`Successfully updated Blood Request`, { variant: 'success' });
        handleFetchBloodRequest();
      } else {
        console.error(response.message || 'Failed to update report type');
        toast(`Failed to update Blood Request`, { variant: 'error' });
      }
    } catch (error) {
      console.error('Error submitting the form:', error);
      toast('An error occurred while processing your request', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusCancelChange = async (row, type) => {
    setLoading(true);
    try {
      const response = await request('/blood-request-status-cancel', {
        method: 'PUT',
        params: row?._id
      });
      if (response?.success) {
        toast(`Successfully updated Blood Request Status`, { variant: 'success' });
        handleFetchBloodRequest();
      } else {
        console.error(response.message || 'Failed to update report type');
        toast(`Failed to update Blood Request Status`, { variant: 'error' });
      }
    } catch (error) {
      console.error('Error submitting the form:', error);
      toast('An error occurred while processing your request', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusDonorChange = async (row, type) => {
    setLoading(true);
    try {
      const response = await request('/blood-request-status-donor', {
        method: 'PUT',
        params: row._id
      });
      if (response?.success) {
        toast(`Successfully updated Blood Request`, { variant: 'success' });
        handleFetchBloodRequest();
        reset();
      } else {
        console.error(response.message || 'Failed to update report type');
        toast(`Failed to update Blood Request`, { variant: 'error' });
      }
    } catch (error) {
      console.error('Error submitting the form:', error);
      toast('An error occurred while processing your request', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusIssueChange = async (row, type) => {
    setLoading(true);
    try {
      const response = await request('/blood-request-status-issue', {
        method: 'PUT',
        params: row?._id
      });
      if (response?.success) {
        toast(`Successfully updated Blood Request`, { variant: 'success' });
        handleFetchBloodRequest()
      } else {
        console.error(response.message || 'Failed to update report type');
        toast(`Failed to update Blood Request`, { variant: 'error' });
      }
    } catch (error) {
      console.error('Error submitting the form:', error);
      toast('An error occurred while processing your request', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Paper
        sx={{
          p: 0,
          flex: 1,
          borderRadius: 0,
          boxShadow: 'none',
          width: '100%',
          height: 'auto'
        }}
      >
        <Container
          sx={{
            mt: 2,
            p: 0.2,
            border: '1px solid',
            borderColor: 'grey.300',
            borderRadius: 1,
            width: '100%',
            maxWidth: 'none',
            minWidth: '100%',
            boxSizing: 'border-box'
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
                Blood Request Status
              </Typography>
              <Stack direction="row" justifyContent="flex-end" sx={{ mb: 3 }} spacing={1}>
                <CustomButtonn
                  id={'Exit'}
                  variant="contained"
                  onClick={() => {
                  }}
                >
                  Exit
                </CustomButtonn>
              </Stack>
            </Stack>
            <Grid container spacing={1}>
              <Grid item xs={12} sx={{boxShadow: '0px 0px 10px 3px #0099ff', display: 'flex', flexDirection: 'column', gap: 0.3 ,border:"1px solid grey.300",padding:"20px",borderRadius:"10px"}}>
                <Grid item xs={9} sx={{ display: 'flex', flexDirection: 'column', gap: 0.3 }}>
                  <Stack spacing={0.2} direction="row" alignItems="center">
                    <Typography sx={{ fontWeight: 700, fontSize: '1.4rem' }}>Blood Request Status</Typography>
                    <Radio
                      sx={{ flex: 0.3 }}
                      name="requested"
                      checked={selectedRadio === 'requested'}
                      onChange={handleRadioChange}
                    />
                    <Typography sx={{ fontWeight: 700, fontSize: '1.4rem', color: 'red' }}>Requested</Typography>
                    <Radio
                      sx={{ flex: 0.2 }}
                      name="crossmatch"
                      checked={selectedRadio === 'crossmatch'}
                      onChange={handleRadioChange}
                    />
                    <Typography sx={{ fontWeight: 700, fontSize: '1.4rem', color: 'red' }}>Cross Match</Typography>
                    <Radio
                      sx={{ flex: 0.2, width:'500px' }}
                      name="cancelled"
                      checked={selectedRadio === 'cancelled'}
                      onChange={handleRadioChange}
                    />
                    <Typography sx={{ fontWeight: 700, fontSize: '1.4rem', color: 'red' }}>Cancel</Typography>
                    <Radio
                      sx={{ flex: 0.2 }}
                      name="donor"
                      checked={selectedRadio === 'donor'}
                      onChange={handleRadioChange}
                    />
                    <Typography sx={{ fontWeight: 700, fontSize: '1.4rem', color: 'red' }}>Donor</Typography>
                    <Radio
                      sx={{ flex: 0.2 }}
                      name="issue"
                      checked={selectedRadio === 'issue'}
                      onChange={handleRadioChange}
                    />
                    <Typography sx={{ fontWeight: 700, fontSize: '1.4rem', color: 'red' }}>Issue</Typography>
                  </Stack>
                </Grid>
                <Grid item xs={12} sx={{ display: 'flex', flexDirection: 'row', height: '40rem' }}>
                  <BloodRequestStatusTable
                    containerSX={{ width: '100%', border: '1px solid rgba(0,0,0,0.27)', minHeight: '30rem' }}
                    data={bloodBankStatusDataObj?.data || []}
                    columns={TABLE_HEADER}
                    size="small"
                    showStatuses={true}
                    handleStatusCrossMatchChange={handleStatusCrossMatchChange}
                    handleStatusCancelChange={handleStatusCancelChange}
                    handleStatusIssueChange={handleStatusIssueChange}
                    handleStatusDonorChange={handleStatusDonorChange}
                    selectedRadio={selectedRadio}
                  />
                </Grid>
              </Grid>
            </Grid>
          </FormProvider>
        </Container>
      </Paper>
    </>
  );
};
