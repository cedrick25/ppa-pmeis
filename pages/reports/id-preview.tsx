'use client'
import { PDFViewer, StyleSheet, Document, Page, View, Text, Font, Image } from "@react-pdf/renderer";

Font.register(
  {
    family: 'perpetua',
    src: '/fonts/perpetua.ttf'
  }
)
Font.register(
  {
    family: 'perpetua-bold',
    src: '/fonts/perpetua-bold.ttf'
  }
);
Font.register(
  {
    family: 'arial',
    src: '/fonts/arial.ttf'
  }
);
Font.register(
  {
    family: 'arial-bold',
    src: '/fonts/ARIALNB.ttf'
  }
);
Font.register(
  {
    family: 'georgia',
    src: '/fonts/georgia.ttf'
  }
);
Font.register(
  {
    family: 'liberation-serif',
    src: '/fonts/liberation-serif.ttf'
  }
);
Font.register(
  {
    family: 'liberation-serif-bold',
    src: '/fonts/liberation-sans-bold.ttf'
  }
);
Font.register(
  {
    family: 'rockwell',
    src: '/fonts/rockwell.ttf'
  }
);
Font.register(
  {
    family: 'rockwell-bold',
    src: '/fonts/rockwell-bold.ttf'
  }
);
Font.register(
  {
    family: 'times-new-roman-bold',
    src: '/fonts/times-new-roman-bold.ttf'
  }
);
Font.register(
  {
    family: 'calibri',
    src: '/fonts/calibri.ttf'
  }
);

interface FrontData {
  administrator: string;
  currentIndex: number;
  fieldOfficeName: string;
  fullName: string;
  id: string;
  position: string;
  regionName: string;
  volunteersCount: number
}

interface BackData {
  appointedDate: string;
  bloodType: string;
  code: string;
  currentIndex: number
  emergencyName: string;
  emergencyNumber: string;
  height: number;
  position: string;
  presentAddress: string;
  validUntil: string;
  volunteersCount: number;
  weight: number;
}

interface IdData {
  back: BackData[];
  front: FrontData[];
}

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  section: {
    width: '50%',
    height: '50%',
    border: '1px dashed gray',
  },
  frontHeader: {
    textAlign: 'center'
  },
  headerTitle: {
    textAlign: 'center',
    fontFamily: 'perpetua',
    fontSize: 12,
    marginTop: 2,
  },
  headerSubTitle: {
    textAlign: 'center',
    fontFamily: 'arial-bold',
    fontWeight: 900,
    fontSize: 11,
    marginTop: 5,
  }
});

const IdDocument = () => {
  const search = new URLSearchParams(window.location.search);
  const data: IdData = JSON.parse(search.get('data') ?? '');

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {
          data.front.map(frontData => {
            const nameFontSize = frontData.fullName.length > 20 
              ? frontData.fullName.length > 35
                ? 18
                : 20
              : 22;

            return (
              <View style={styles.section} key={frontData.id}>
                <Image src="/images/logo.png" style={{width: 43, height: 45, position: 'absolute', top: 13, left: 5, zIndex: 2}}/>
                <View style={styles.frontHeader}>
                  <Text style={styles.headerTitle}>Republic of the Philippines</Text>
                  <Text style={styles.headerTitle}>Department of Justice</Text>
                  <Text style={styles.headerSubTitle}>PAROLE AND PROBATION ADMINISTRATION</Text>
                </View>
                <View style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                  <Image src="/images/placeholder-1x1.png" style={{margin: '47px 0', width: 95, height: 95}}/>
                </View>
                <View>
                  <Text style={{fontFamily: 'perpetua-bold', fontWeight: 'bold', fontSize: 14, textAlign: 'center'}}>ID No. {frontData.id}</Text>
                </View>
                <View style={{marginTop: 15, padding: 5, backgroundColor: '#ffff00'}}>
                  <Text style={{fontFamily: 'georgia', fontWeight: 'bold', fontSize: 22, textAlign: 'center'}}>{frontData.fullName}</Text>
                </View>
                <View style={{padding: 5, backgroundColor: '#ff9900'}}>
                  <Text style={{fontFamily: 'georgia', fontWeight: 'bold', fontSize: 17, textAlign: 'center', color: '#ffffff'}}>Volunteer Probation Assistant</Text>
                </View>
                <View>
                  <Text style={{fontSize: 12, fontFamily: 'liberation-serif-bold', textAlign: 'center'}}>{frontData.fieldOfficeName}</Text>
                  <Text style={{fontSize: 12, fontFamily: 'liberation-serif-bold', textAlign: 'center'}}>{frontData.regionName}</Text>
                </View>
                <View style={{marginTop: 30}}>
                  <Text style={{fontSize: 12, fontFamily: 'rockwell-bold', textAlign: 'center'}}>{frontData.administrator}</Text>
                  <Text style={{fontSize: 12, fontFamily: 'arial', textAlign: 'center'}}>Administrator</Text>
                </View>
              </View>
            )
          })
        }
      </Page>

      <Page size="A4" style={styles.page}>
        {
          data.back.map(backData => {

            return (
              <View style={{...styles.section, padding: 20}} key={backData.currentIndex}>
                <View>
                  <Text style={{fontFamily: 'arial', textAlign: 'right', fontSize: 10}}>{backData.code}</Text>
                </View>
                <View style={{border: '1px solid #000', paddingTop: 5}}>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 12}}>ADDRESS:</Text>
                </View>
                <View style={{border: '1px solid #000', borderTop: 0, padding: 5, minHeight: 50, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                  <Text style={{fontFamily: 'calibri', fontSize: 10}}>{backData.presentAddress}</Text>
                </View>
                <View style={{border: '1px solid #000', display: 'flex', flexDirection: 'row', borderTop: 0, textAlign: 'center'}}>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 9, width: '33.333%', borderRight: '1px solid #000'}}>BLOOD TYPE</Text>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 9, width: '33.333%', borderRight: '1px solid #000'}}>HEIGHT</Text>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 9, width: '33.333%'}}>WEIGHT</Text>
                </View>
                <View style={{border: '1px solid #000', display: 'flex', flexDirection: 'row', borderTop: 0, textAlign: 'center'}}>
                  <Text style={{fontFamily: 'arial', fontSize: 10, width: '33.333%', borderRight: '1px solid #000', padding: '15px 0'}}>{backData.bloodType}</Text>
                  <Text style={{fontFamily: 'arial', fontSize: 10, width: '33.333%', borderRight: '1px solid #000', padding: '15px 0'}}>{backData.height}</Text>
                  <Text style={{fontFamily: 'arial', fontSize: 10, width: '33.333%', padding: '15px 0'}}>{backData.weight}</Text>
                </View>
                <View style={{border: '1px solid #000', marginTop: 20}}>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 12}}>IN CASE OF EMERGENCY, NOTIFY:</Text>
                </View>
                <View style={{border: '1px solid #000', borderTop: 0, padding: 5, minHeight: 50, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                  <Text style={{fontFamily: 'calibri', fontSize: 10}}>{backData.emergencyName}</Text>
                </View>
                <View style={{border: '1px solid #000', borderTop: 0}}>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 12}}>TEL. NO. : <Text style={{fontFamily: 'calibri', fontSize: 10}}>{backData.emergencyNumber}</Text></Text>
                </View>
                <View>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'center'}}>* This card is non-transferable and must be worn at</Text>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'center'}}>all times when supervising clients.</Text>
                </View>
                <View>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'center'}}>* Heavy penalty for unlawful use pursuant to Article</Text>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'center'}}>177 and 179, RPC</Text>
                </View>
                <View style={{marginTop: 50, borderBottom: '1px solid #000', marginLeft: '10%', marginRight: '10%'}}>
                </View>
                <View>
                  <Text style={{fontFamily: 'perpetua', fontSize: 13, textAlign: 'center'}}>Signature</Text>
                  <Text style={{fontFamily: 'arial-bold', textAlign: 'center', fontSize: 9}}>This ID valid from {backData.appointedDate}</Text>
                  <Text style={{fontFamily: 'arial-bold', textAlign: 'center', fontSize: 9}}>until {backData.validUntil}</Text>
                </View>
              </View>
            )
          })
        }
      </Page>
    </Document>
  )
};

export default function IdPreview() {
  return (
    <PDFViewer style={{width: '100%', height: '100vh'}}>
      <IdDocument />
    </PDFViewer>
  )
}
