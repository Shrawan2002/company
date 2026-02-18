import {
  Document,
  PDFViewer,
  Page as PDFPage,
  StyleSheet,
  Text as PDFText,
  View as PDFView
} from '@react-pdf/renderer';
import { getCurrentDateTime, request, toast } from '../../../../../utils';
import { useCallback, useEffect, useState } from 'react';

const fullScreenStyles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    zIndex: 1000,
    backgroundColor: 'white'
  }
};

const styles = StyleSheet.create({
  page: {
    padding: 20,
    paddingTop: '20%',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  text: {
    fontSize: 10
  },
  textUnderlined: {
    fontSize: 10,
    textDecoration: 'underline'
  },
  heading: {
    fontSize: 14,
    fontWeight: 'ultrabold',
    marginBottom: 10,
    textAlign: 'center'
  },
  contentContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 40
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: 3
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    gap: '0.5rem'
  }
});

const Page = ({ style, children, ...props }) => (
  <PDFPage style={{ ...styles.page, ...style }} {...props}>
    {children}
  </PDFPage>
);

const View = ({ style, children, ...props }) => (
  <PDFView style={{ ...style }} {...props}>
    {children}
  </PDFView>
);

const Text = ({ style, content, ...props }) => (
  <PDFText style={{ ...styles.text, ...style }} {...props}>
    {content}
  </PDFText>
);

export const PatientRegisterationPDF = ({ data }) => {
  const [record, setRecord] = useState();
  const getPatientRegisterationData = useCallback(async (id) => {
    const response = await request('/patient-registeration-print', { method: 'GET', params: id });
    if (response?.success) {
      setRecord(response.data);
    } else {
      toast('Failed to fetch record details', { variant: 'error' });
    }
  }, []);
  useEffect(() => {
    if (data._id) {
      getPatientRegisterationData(data._id);
    }
  }, [data, getPatientRegisterationData]);

  return (
    <>
      {record && (
        <div style={fullScreenStyles.container}>
          <PDFViewer width="100%" height="100%" showToolbar>
            <Document title={`${record.name} Registration`}>
              <Page size="A4" style={styles.page}>
                <Text content="Opd Slip" style={styles.heading} />
                <View style={styles.contentContainer}>
                  <View style={styles.column}>
                    <View style={styles.row}>
                      <Text content="UHID NO.         :- " style={{ fontSize: 10, fontWeight: 'bold' }} />
                      <Text content={`${record.uhid}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Patient Name   :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.name}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Guardian Name    :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.guardian_name}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Pay Type          :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.pay_type}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Token No.         :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.token_no}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Opd Type         :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.opd_type}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Address           :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.address}`} style={styles.textUnderlined} />
                    </View>
                  </View>
                  <View style={styles.column}>
                    <View style={styles.row}>
                      <Text content="Op No                       :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.op_no}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Age/Sex                    :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.age} ${record.gender}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Department               :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.department}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Consultant                :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.consultant}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Opd Fee                   :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.opd_fee}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Sponsor/Panel         :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.sponsor}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Op Date/Time          :- " style={{ fontSize: 10 }} />
                      <Text content={`${getCurrentDateTime('', record.op_date)}`} style={styles.textUnderlined} />
                    </View>
                    <View style={styles.row}>
                      <Text content="Mobile No.                :- " style={{ fontSize: 10 }} />
                      <Text content={`${record.mobile}`} style={styles.textUnderlined} />
                    </View>
                  </View>
                </View>
              </Page>
            </Document>
          </PDFViewer>
        </div>
      )}
    </>
  );
};
