'use client'
import { useState, useEffect } from "react";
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
    family: 'georgia-bold',
    src: '/fonts/georgiab.ttf'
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
    src: '/fonts/LiberationSerif-Bold.ttf'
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
    paddingTop:5,
    paddingLeft: 9,
    paddingRight: 10,
  },
  section: {
    width: '50%',
    height: '49%'
  
  },
  sectionBack: {
    width: '50%',
    height: '49%'
  },
  frontHeader: {
    textAlign: 'center',
    marginLeft: 10,
    marginTop: 5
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
  
  const getFontSize = (text) => {
  const txtSize = text.length;
  if (txtSize <= 20) return 21;
  if (txtSize <= 25) return 19;
  if (txtSize <= 30) return 17;
  return 23;};
  
  const getFontSizeOffice = (text) => {
  
  const txtSize = text.length;
  console.log(txtSize);
  if (txtSize <= 40) return 13;
   return 12;
  };
  
  const firstLetterCapital = (text) => {
  	 return text
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  }
  
  const isOdd = data.back.length % 2 !== 0;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {
          data.front.map(frontData => {
       
              
             const idName = frontData.fullName;

            return (
              <View style={{...styles.section,   border: '1px solid black'}}  key={frontData.id} >
                <Image src="/images/logo.png" style={{width: 43, height: 45, position: 'absolute', top: 13, left: 10, zIndex: 2}}/>
                <View style={styles.frontHeader}>
                  <Text style={styles.headerTitle}>Republic of the Philippines</Text>
                  <Text style={styles.headerTitle}>Department of Justice</Text>
                  <Text style={styles.headerSubTitle}>PAROLE AND PROBATION ADMINISTRATION</Text>
                </View>
                <View style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                  <Image src="/images/placeholder-1x1.png" style={{margin: '40px 0', width: 73, height: 70}}/>
                </View>
                <View>
                  <Text style={{fontFamily: 'perpetua-bold', fontWeight: 'bold', fontSize: 12, textAlign: 'center'}}>ID No. {frontData.id}</Text>
                </View>
                <View style={{marginTop: 15, padding: 5, backgroundColor: '#ffff00', height: 35}}>
                  <Text  style={{fontFamily: 'georgia', fontWeight: 'bold', fontSize: getFontSize(idName), textAlign: 'center'}}>{idName}</Text>
                </View>
                <View style={{padding: 5, backgroundColor: '#ff9900'}}>
                  <Text style={{fontFamily: 'georgia-bold', fontWeight: 'bold', fontSize: 17, textAlign: 'center', color: '#ffffff', fontSize: 14}}>Volunteer Probation Assistant</Text>
                </View>
                <View style={{paddingLeft: 10,paddingRight: 10}}>
                  <Text style={{fontSize: getFontSizeOffice(frontData.fieldOfficeName), fontFamily: 'liberation-serif-bold', textAlign: 'center'}}>{frontData.fieldOfficeName}</Text>
                  <Text style={{fontSize: 13, fontFamily: 'liberation-serif-bold', textAlign: 'center'}}>{frontData.regionName}</Text>
                </View>
                <View style={{marginTop: 53}}>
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
            <>
              {data.back.length == 1 && (
                     <View style={{...styles.section, padding: 20}} key={backData.currentIndex}>
                     </View>
              )}
              
               {data.back.length == 3 && backData.currentIndex == 2 && (
                     <View style={{...styles.section, padding: 20}} key={backData.currentIndex}>
                     </View>
              )}
            
              <View style={{...styles.section, padding: 20}} key={backData.currentIndex}>
                <View style={{marginRight: -3}}>
                  <Text style={{fontFamily: 'arial', textAlign: 'right', fontSize: 10 }}>{backData.code} </Text>
                </View>
                <View style={{border: '1px solid #000', paddingTop: 1}}>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 12}}>  ADDRESS:</Text>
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
                  <Text style={{fontFamily: 'arial', fontSize: 10, width: '33.333%', borderRight: '1px solid #000', padding: '15px 0'}}>{backData.height} cm</Text>
                  <Text style={{fontFamily: 'arial', fontSize: 10, width: '33.333%', padding: '15px 0'}}>{backData.weight} kg</Text>
                </View>
                <View style={{border: '1px solid #000', marginTop: 15}}>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 12}}>  IN CASE OF EMERGENCY, NOTIFY:</Text>
                </View>
                <View style={{border: '1px solid #000', borderTop: 0, padding: 5, minHeight: 50, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                  <Text style={{fontFamily: 'calibri', fontSize: 10}}>{backData.emergencyName}</Text>
                </View>
                <View style={{border: '1px solid #000', borderTop: 0, paddingTop: 2}}>
                  <Text style={{fontFamily: 'times-new-roman-bold', fontSize: 12}}>  TEL. NO. : <Text style={{fontFamily: 'calibri', fontSize: 10}}>{backData.emergencyNumber}</Text></Text>
                </View>
                <View style={{marginTop: 5}}>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'left'}}>* This card is non-transferable and must be worn at all times when supervising clients.</Text>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'left'}}></Text>
                </View>
                <View style={{marginTop: 10}}>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'left'}}>* Heavy penalty for unlawful use pursuant to Article 177 and 179, RPC</Text>
                  <Text style={{fontFamily: 'perpetua', fontSize: 11, textAlign: 'left'}}></Text>
                </View>
                <View style={{marginTop: 53, borderBottom: '1px solid #000', marginLeft: '10%', marginRight: '10%'}}>
                </View>
                <View>
                  <Text style={{fontFamily: 'perpetua', fontSize: 13, textAlign: 'center'}}>Signature</Text>
                  <Text style={{fontFamily: 'arial-bold', textAlign: 'center', fontSize: 9,marginTop: 5}}>This ID is valid until {backData.validUntil}</Text>
                  <Text style={{fontFamily: 'arial-bold', textAlign: 'center', fontSize: 9,marginTop: 5}}>This ID must be surrendered upon expiration.</Text>
                </View>
              </View>
              </>
            )
          })
        }
      </Page>
    </Document>
  )
};

export default function IdPreview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <PDFViewer style={{width: '100%', height: '100vh'}}>
      <IdDocument />
    </PDFViewer>
  )
}
