import {
  Document,
  PDFViewer,
  Page as PDFPage,
  StyleSheet,
  Text as PDFText,
  View as PDFView,
  Image as PDFImage,
  Font
} from '@react-pdf/renderer';
import { BASE_URL, dateFormatter } from '../../../../../utils';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';


Font.register({
  family: 'Roboto',
  fonts: [{ src: '/Roboto-Bold.ttf', fontWeight: 'bold' }]
});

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
    border: '1px Solid black',
    padding: '10px'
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
    flexDirection: 'row'
  },
  row2: {
    flexDirection: 'row',
    marginBottom: 5
  },
  text: {
    fontSize: 9,
    display: 'inline-block'
  },
  textBold: {
    fontSize: 9,
    fontWeight: 'bold',
    fontFamily:"Roboto"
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
    width: '13.28%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#bfbfbf',
    padding: 5
  },
  tableCellHeader: {
    fontSize: 10,
    fontWeight: 'bold'
  },
  columnHeader: {
    width: '15%',
    backgroundColor: '#1976D2',
    color: 'white',
    padding: 5,
    textAlign: 'center',
    marginTop: '2%'
  },
  tableCell: {
    fontSize: 10
  },
  columnContent: {
    width: '15%',
    padding: 6,
    textAlign: 'center',
    alignItems: 'center'
  }
});

const COLORS = ['#f0f0f0', '#e0e0e0'];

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

export const PurchaseOrderPrintPdf = ({ data }) => {
  const [term,setTerm] = useState('')


  const getTermsList = useCallback(async () => {
    try {
      const response = await axios.get(`${BASE_URL}/purchase-order-term/list`);
      setTerm(response.data);
    } catch (error) {
      console.error('Error fetching user list:', error);
    }
  }, []);

  useEffect(() => {
    getTermsList();
  }, []);

  // Function to format the date to "Mon-YY" format
  function formatDateToMonthYear(dateString) {
    const date = new Date(dateString);
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear().toString().slice(-2);
    return `${month}-${year}`;
  }

  const grandTotal = parseFloat((data?.bill_amount + data?.cgst + data?.sgst).toFixed(2));

  console.log(term,"TERMS")
  return (
    <PDFViewer width="100%" height="100%" showToolbar>
      <Document title={`Purchase Order`} >
        <Page size="A4" style={styles.page}>
          <PDFImage
            src="/logo_Hospital_m.jpeg"
            style={{ width: '100%', height: '80px', marginBottom: 1, marginRight: '10%' }}
          />
          <View style={styles.row}>
            <Text content="Purchase Order" style={{ fontSize: '14px', margin: '0 auto' ,fontFamily:"Roboto"}} />
          </View>
          <View style={styles.contentContainer}>
            <View style={styles.column}>
              <View style={styles.row2}>
                <Text content="Order No.           :   " style={styles.textBold} />
                <Text content={`${data.orderNo}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Delivery Date     :  " style={styles.textBold} />
                <Text content={`${dateFormatter(data.delDate)}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Date/Time          :  "  style={styles.textBold}/>
                <Text content={`${dateFormatter(data.date)}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Supplier              :  " style={styles.textBold}/>
                <Text content={`${data.supplier?.ledger_name}`} />
              </View>
            </View>
            <View style={styles.column}>
              <View style={styles.row2}>
                <Text content="Delivery Mode      : " style={styles.textBold}/>
                <Text content={`${data.delMode}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Exchange Rate     : " style={styles.textBold}/>
                <Text content={`${data.exRate}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Product Type        :  " style={styles.textBold}/>
                <Text content={`${data?.productType}`} />
              </View>
            </View>
            <View style={styles.column}>
              <View style={styles.row2}>
                <Text content="Location           :  " style={styles.textBold}/>
                <Text content={`${data.location?.warehouse_name}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Currency          :  " style={styles.textBold} />
                <Text content={`${data.currency}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Order Type       :   "  style={styles.textBold}/>
                <Text content={`${data.type}`} />
              </View>
            </View>
          </View>

          {/* Table */}
          <View style={styles.row}>
            <Text style={{ ...styles.columnHeader, width: '20%' }} content="Sr." />
            <Text style={{ ...styles.columnHeader, width: '30%', textAlign: 'start' }} content="Product" />
            <Text style={{ ...styles.columnHeader, width: '20%' }} content="Pack" />
            <Text style={{ ...styles.columnHeader, width: '15%' }} content="HSN" />
            <Text style={{ ...styles.columnHeader, width: '20%' }} content="Order Qty" />
            <Text style={{ ...styles.columnHeader, width: '20%' }} content="Amount" />
          </View>
          {data.productDetails &&
            data?.productDetails?.map((service, index) => (
              <View key={index} style={{ ...styles.row, backgroundColor: COLORS[index % COLORS.length] }}>
                <Text style={{ ...styles.columnContent, width: '20%' }} content={index + 1} />
                <Text
                  style={{ ...styles.columnContent, width: '30%', textAlign: 'start' }}
                  content={service.productName}
                />
                <Text style={{ ...styles.columnContent, width: '20%' }} content={service.packing} />
                <Text style={{ ...styles.columnContent, width: '15%' }} content={service.hsn_code} />
                <Text style={{ ...styles.columnContent, width: '20%' }} content={service.order_qty} />
                <Text style={{ ...styles.columnContent, width: '20%' }} content={service?.amount} />
              </View>
            ))}

          <View style={styles.contentContainer2}>
            <View style={styles.column}>
              <View style={{ marginTop: '35px' }}>
                <Text content="Print Date /Time        :" style={styles.textBold}/>
                <Text content={`${dateFormatter()}`} />
              </View>
            </View>
            <View style={{ ...styles.column, marginLeft: '60%' }}>
              <View style={styles.row2}>
                <Text content="Sub Total       :  "  style={styles.textBold}/>
                <Text content={`${data.totalAmt}`} />
              </View>
              <View style={styles.row2}>
                <Text content="Discount        :  " style={styles.textBold}/>
                <Text content={`${data.dis_amt || 0 }`} />
              </View>
              <View style={styles.row2}>
                <Text content="Bill Amount   :  " style={styles.textBold}/>
                <Text content={`${data.totalAmt}`} />
              </View>
              <View
                style={{
                  ...styles.row
                }}
              >
              </View>
            </View>
          </View>
          <View style={styles.column}>
              <View style={{ marginTop: '35px' }}>
                <Text content="Purchase Order Terms      :" style={styles.textBold}/>
                <Text content={term?.data?.[0]?.purchase_term || "No purchase term available"} />
              </View>
            </View>
        </Page>
      </Document>
    </PDFViewer>
  );
};
