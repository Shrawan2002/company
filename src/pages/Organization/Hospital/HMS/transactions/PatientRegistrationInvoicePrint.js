import {
  Document,
  PDFViewer,
  Page as PDFPage,
  StyleSheet,
  Text as PDFText,
  View as PDFView,
  Image as PDFImage
} from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 20
  },
  heading: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20
  },
  line: {
    height: 0.8,
    backgroundColor: 'black',
    marginVertical: 0
  },
  line2: {
    height: 0.4,
    backgroundColor: 'black',
    marginVertical: 10
  },
  contentContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 0,
    marginBottom: 0,
    border: '1px Solid Black',
    padding: '8px'
  },
  contentContainer2: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 0
  },
  column: {
    flex: 1,
    paddingHorizontal: 10
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5
  },
  text: {
    fontSize: 9,
    display: 'inline-block'
  },
  textBold: {
    fontSize: 9,
    fontWeight: 'bold'
  },
  textUnderlined: {
    textDecoration: 'underline'
  },
  table: {
    display: 'table',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    marginTop: 5
  },
  tableRow: {
    flexDirection: 'row'
  },
  tableColHeader: {
    width: '20.28%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    backgroundColor: '#f0f0f0',
    padding: 5
  },
  tableCol: {
    width: '20.28%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    padding: 5
  },
  tableCellHeader: {
    fontSize: 10,
    fontWeight: 'bold'
  },
  tableCell: {
    fontSize: 10
  }
});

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

export const PatientRegistrationInvoicePrint = ({ data }) => {
  console.log(data);
  return (
    <div style={fullScreenStyles.container}>
      <PDFViewer width="100%" height="100%" showToolbar>
        <Document title={`Opd Service Invoice`}>
          <Page size="A4" style={styles.page}>
            <PDFImage
              src="/logo_Hospital_m.jpeg"
              style={{ width: '50%', height: '50px', marginBottom: 20, marginLeft: '120px' }}
            />
            <View style={styles.row}>
              <Text content="OPD Consultancy Detailed Reciept" style={{ fontSize: '12px', margin: '0 auto' }} />
            </View>
            <View style={styles.contentContainer}>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="UHID No.     : " style={styles.textBold} />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="OP No.        :" style={styles.textBold} />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Date            :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Ref By         :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Patient Name       : " />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Age/Sex             :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Mobile                : " />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Address             : " />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Department            :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Sponsor                  :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="OPD Type               : " />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
              </View>
            </View>

            {/* Table */}
            <View style={styles.table}>
              <View style={styles.tableRow}>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Sr No." />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Services" />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Amount" />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Discount" />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Net Amount" />
                </View>
              </View>
              {data.services && data.services.length > 0 ? (
                data.services.map((service, index) => (
                  <View key={index} style={styles.tableRow}>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell} content={service.name} />
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell} content={service.qty} />
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell} content={service.rate} />
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell} content={service.amount} />
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell} content={service.disc} />
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell} content={service.emgCharge} />
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell} content={service.netAmount} />
                    </View>
                  </View>
                ))
              ) : (
                <View style={styles.tableRow}>
                  <View style={styles.tableCol}>
                    <Text style={styles.tableCell} content="1" />
                  </View>
                </View>
              )}
            </View>
            <View style={styles.contentContainer2}>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Payment Mode     : " style={styles.textBold} />
                  <Text content={`CASH`} style={styles.textUnderlined} />
                </View>

                <View style={{ marginTop: '20px' }}>
                  <Text content={`Remarks      :`} />
                </View>
                <View style={styles.line} />
                <View style={{ marginTop: '10px' }}>
                  <Text content="Recieved With Thanks From:" />
                </View>
                <View style={{ marginTop: '30px' }}>
                  <Text content="Print Date/Time:" />
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Net Amount                  :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Received Amount         :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>

                <View style={{ marginTop: '20px' }}>
                  <Text content="Recieved By         :" />
                  <Text style={styles.textUnderlined} />
                </View>
                <View style={{ marginTop: '20px' }}>
                  <Text content="Authorised Signatory       :" />
                  <Text style={styles.textUnderlined} />
                </View>
              </View>
            </View>
          </Page>
        </Document>
      </PDFViewer>
    </div>
  );
};
