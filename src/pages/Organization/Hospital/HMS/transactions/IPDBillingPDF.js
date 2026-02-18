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
    height: 0.6,
    backgroundColor: 'black',
    marginVertical: 10,
    marginTop: '40px'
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
    width: '14.28%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    backgroundColor: '#f0f0f0',
    padding: 5
  },
  tableCol: {
    width: '14.28%',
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

export const IPDBillingPDF = ({ data }) => {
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
              <Text content="IPD Bill      " style={{ fontSize: '12px', margin: '0 auto' }} />
            </View>
            <View style={styles.contentContainer}>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Reciept No.     : " style={styles.textBold} />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Ipd No.        :" style={styles.textBold} />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Age/Gender      :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Date/Time     : " />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Uhid No.            :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Ward    : " />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Patient Name            :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Department                :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Operating Doctor    : " />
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
                  <Text style={styles.tableCellHeader} content="Procedure" />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Qty" />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Rate" />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Amount" />
                </View>
                <View style={styles.tableColHeader}>
                  <Text style={styles.tableCellHeader} content="Cons." />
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
                  <Text content="Total Amount     : " style={styles.textBold} />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Net Amt             :" style={styles.textBold} />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={{ marginTop: '50px' }}>
                  <Text content={`Created By      :`} />
                </View>
                <View style={{ marginTop: '10px' }}>
                  <Text content={`Remarks      :`} />
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Service Discount     : " />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Received Amt          :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Payment Mode        :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>

                <View style={{ marginTop: '35px' }}>
                  <Text content="Print Date /Time        :" />
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.row}>
                  <Text content="Bill Discount          :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>
                <View style={styles.row}>
                  <Text content="Balance Amt         :" />
                  <Text content={`${data.uhid}`} style={styles.textUnderlined} />
                </View>

                <View style={{ marginTop: '20px' }}>
                  <Text content="Recieved By         :" />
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
