import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  TextInput,
} from 'react-native';

const FlexExample = () => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Original Flex Example</Text>

      <View style={[styles.flexContainer, {flexDirection: 'column'}]}>
        <View style={{flex: 1, backgroundColor: 'red'}} />
        <View style={{flex: 2, backgroundColor: 'darkorange'}} />
        <View style={{flex: 3, backgroundColor: 'green'}} />
      </View>
    </View>
  );
};


const FlexDirectionBasics = () => {
  const [flexDirection, setFlexDirection] = useState('column');

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Interactive flexDirection Example</Text>

      <SharedPreviewLayout
        label="flexDirection"
        values={['column', 'row', 'column-reverse', 'row-reverse']}
        selectedValue={flexDirection}
        setSelectedValue={setFlexDirection}>
        <View style={[styles.box, {backgroundColor: 'powderblue'}]} />
        <View style={[styles.box, {backgroundColor: 'skyblue'}]} />
        <View style={[styles.box, {backgroundColor: 'steelblue'}]} />
      </SharedPreviewLayout>
    </View>
  );
};


const DirectionLayout = () => {
  const [direction, setDirection] = useState('ltr');

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Interactive direction Example</Text>

      <SharedPreviewLayout
        label="direction"
        values={['ltr', 'rtl']}
        selectedValue={direction}
        setSelectedValue={setDirection}>
        <View style={[styles.box, {backgroundColor: 'powderblue'}]} />
        <View style={[styles.box, {backgroundColor: 'skyblue'}]} />
        <View style={[styles.box, {backgroundColor: 'steelblue'}]} />
      </SharedPreviewLayout>
    </View>
  );
};


const JustifyContentBasics = () => {
  const [justifyContent, setJustifyContent] = useState('flex-start');

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Interactive justifyContent Example</Text>

      <SharedPreviewLayout
        label="justifyContent"
        values={[
          'flex-start',
          'flex-end',
          'center',
          'space-between',
          'space-around',
          'space-evenly',
        ]}
        selectedValue={justifyContent}
        setSelectedValue={setJustifyContent}>
        <View style={[styles.box, {backgroundColor: 'powderblue'}]} />
        <View style={[styles.box, {backgroundColor: 'skyblue'}]} />
        <View style={[styles.box, {backgroundColor: 'steelblue'}]} />
      </SharedPreviewLayout>
    </View>
  );
};


const AlignItemsLayout = () => {
  const [alignItems, setAlignItems] = useState('stretch');

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Interactive alignItems Example</Text>

      <SharedPreviewLayout
        label="alignItems"
        values={['stretch', 'flex-start', 'flex-end', 'center', 'baseline']}
        selectedValue={alignItems}
        setSelectedValue={setAlignItems}>
        <View style={[styles.box, {backgroundColor: 'powderblue'}]} />
        <View style={[styles.box, {backgroundColor: 'skyblue'}]} />
        <View
          style={[
            styles.box,
            {backgroundColor: 'steelblue', width: 'auto', minWidth: 50},
          ]}
        />
      </SharedPreviewLayout>
    </View>
  );
};


const AlignSelfLayout = () => {
  const [alignSelf, setAlignSelf] = useState('stretch');

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Interactive alignSelf Example</Text>

      <SharedPreviewLayout
        label="alignSelf"
        values={['stretch', 'flex-start', 'flex-end', 'center', 'baseline']}
        selectedValue={alignSelf}
        setSelectedValue={setAlignSelf}>
        <View
          style={[
            styles.box,
            {backgroundColor: 'powderblue', width: 'auto', minWidth: 50, alignSelf},
          ]}
        />
        <View style={[styles.box, {backgroundColor: 'skyblue'}]} />
        <View style={[styles.box, {backgroundColor: 'steelblue'}]} />
      </SharedPreviewLayout>
    </View>
  );
};


const AlignContentLayout = () => {
  const [alignContent, setAlignContent] = useState('flex-start');

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Interactive alignContent Example</Text>

      <SharedPreviewLayout
        label="alignContent"
        values={[
          'flex-start',
          'flex-end',
          'stretch',
          'center',
          'space-between',
          'space-around',
        ]}
        selectedValue={alignContent}
        setSelectedValue={setAlignContent}>
        <View style={[styles.boxTall, {backgroundColor: 'orangered'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'orange'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'mediumseagreen'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'deepskyblue'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'mediumturquoise'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'mediumslateblue'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'purple'}]} />
      </SharedPreviewLayout>
    </View>
  );
};


const FlexWrapLayout = () => {
  const [flexWrap, setFlexWrap] = useState('wrap');

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Interactive flexWrap Example</Text>

      <SharedPreviewLayout
        label="flexWrap"
        values={['wrap', 'nowrap']}
        selectedValue={flexWrap}
        setSelectedValue={setFlexWrap}>
        <View style={[styles.boxTall, {backgroundColor: 'orangered'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'orange'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'mediumseagreen'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'deepskyblue'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'mediumturquoise'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'mediumslateblue'}]} />
        <View style={[styles.boxTall, {backgroundColor: 'purple'}]} />
      </SharedPreviewLayout>
    </View>
  );
};


const FlexGrowShrinkBasisLayout = () => {
  const [powderblue, setPowderblue] = useState({
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: 'auto',
  });
  const [skyblue, setSkyblue] = useState({
    flexGrow: 1,
    flexShrink: 0,
    flexBasis: 100,
  });
  const [steelblue, setSteelblue] = useState({
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: 200,
  });

  return (
    <View style={styles.section}>
      <Text style={styles.title}>flexGrow / flexShrink / flexBasis Example</Text>

      <View style={[styles.row, {justifyContent: 'space-between'}]}>
        <BoxInfo color="powderblue" {...powderblue} setStyle={setPowderblue} />
        <BoxInfo color="skyblue" {...skyblue} setStyle={setSkyblue} />
        <BoxInfo color="steelblue" {...steelblue} setStyle={setSteelblue} />
      </View>

      <View style={[styles.previewContainer, {flexDirection: 'row'}]}>
        <View
          style={[
            styles.box,
            {
              flexBasis: powderblue.flexBasis,
              flexGrow: powderblue.flexGrow,
              flexShrink: powderblue.flexShrink,
              backgroundColor: 'powderblue',
            },
          ]}
        />
        <View
          style={[
            styles.box,
            {
              flexBasis: skyblue.flexBasis,
              flexGrow: skyblue.flexGrow,
              flexShrink: skyblue.flexShrink,
              backgroundColor: 'skyblue',
            },
          ]}
        />
        <View
          style={[
            styles.box,
            {
              flexBasis: steelblue.flexBasis,
              flexGrow: steelblue.flexGrow,
              flexShrink: steelblue.flexShrink,
              backgroundColor: 'steelblue',
            },
          ]}
        />
      </View>
    </View>
  );
};

const BoxInfo = ({color, flexBasis, flexShrink, flexGrow, setStyle}) => (
  <View style={{flexDirection: 'column', width: 100}}>
    <View style={[styles.boxLabel, {backgroundColor: color}]}>
      <Text style={{color: '#fff', textAlign: 'center', fontWeight: '600'}}>
        Box
      </Text>
    </View>

    <Text style={styles.labelSmall}>flexBasis</Text>
    <TextInput
      value={String(flexBasis)}
      style={styles.input}
      onChangeText={v =>
        setStyle(s => ({
          ...s,
          flexBasis: isNaN(parseInt(v)) ? 'auto' : parseInt(v),
        }))
      }
    />

    <Text style={styles.labelSmall}>flexShrink</Text>
    <TextInput
      value={String(flexShrink)}
      style={styles.input}
      onChangeText={v =>
        setStyle(s => ({
          ...s,
          flexShrink: isNaN(parseInt(v)) ? 0 : parseInt(v),
        }))
      }
    />

    <Text style={styles.labelSmall}>flexGrow</Text>
    <TextInput
      value={String(flexGrow)}
      style={styles.input}
      onChangeText={v =>
        setStyle(s => ({
          ...s,
          flexGrow: isNaN(parseInt(v)) ? 0 : parseInt(v),
        }))
      }
    />
  </View>
);


const SharedPreviewLayout = ({
  label,
  children,
  values,
  selectedValue,
  setSelectedValue,
}) => (
  <View style={{padding: 10}}>
    <Text style={styles.label}>{label}</Text>

    <View style={styles.row}>
      {values.map(value => (
        <TouchableOpacity
          key={value}
          onPress={() => setSelectedValue(value)}
          style={[styles.button, selectedValue === value && styles.selected]}>
          <Text
            style={[
              styles.buttonLabel,
              selectedValue === value && styles.selectedLabel,
            ]}>
            {value}
          </Text>
        </TouchableOpacity>
      ))}
    </View>

    <View style={[styles.previewContainer, {[label]: selectedValue}]}>
      {children}
    </View>
  </View>
);

const RowGapAndColumnGap = () => {
  const [rowGap, setRowGap] = useState(10);
  const [columnGap, setColumnGap] = useState(10);
  
  

  return (
    <PreviewLayout
      rowGap={rowGap}
      columnGap={columnGap}
      handleRowGapChange={setRowGap}
      handleColumnGapChange={setColumnGap}
    >
      <View style={[styles.box, styles.box1]} />
      <View style={[styles.box, styles.box2]} />
      <View style={[styles.box, styles.box3]} />
      <View style={[styles.box, styles.box4]} />
      <View style={[styles.box, styles.box5]} />
    </PreviewLayout>
  );
};

const PreviewLayout = ({ children, rowGap, columnGap, handleRowGapChange, handleColumnGapChange }) => (
  <View style={styles.previewLayoutContainer}>
    <Text style={styles.title}>Row Gap and Column Gap</Text>
    <View style={styles.inputContainer}>
      <View style={styles.itemsCenter}>
        <Text>Row Gap</Text>
        <TextInput
          style={styles.input}
          value={String(rowGap)}
          onChangeText={v => handleRowGapChange(Number(v))}
        />
      </View>
      <View style={styles.itemsCenter}>
        <Text>Column Gap</Text>
        <TextInput
          style={styles.input}
          value={String(columnGap)}
          onChangeText={v => handleColumnGapChange(Number(v))}
        />
      </View>
    </View>
    <View style={[styles.rowGapContainer, { rowGap, columnGap }]}>{children}</View>
  </View>
);

const WidthHeightBasics = () => {
  const [widthType, setWidthType] = useState('auto');
  const [heightType, setHeightType] = useState('auto');

  return (
    <PreviewLayoutWidthHeight
      widthType={widthType}
      heightType={heightType}
      widthValues={['auto', 300, '80%']}
      heightValues={['auto', 200, '60%']}
      setWidthType={setWidthType}
      setHeightType={setHeightType}
    >
      <View
        style={{
          alignSelf: 'flex-start',
          backgroundColor: 'aliceblue',
          width: widthType,
          height: heightType,
          padding: 15,
        }}
      >
        <View style={[styles.box, { backgroundColor: 'powderblue' }]} />
        <View style={[styles.box, { backgroundColor: 'skyblue' }]} />
        <View style={[styles.box, { backgroundColor: 'steelblue' }]} />
      </View>
    </PreviewLayoutWidthHeight>
  );
};

const PreviewLayoutWidthHeight = ({
  children,
  widthType,
  heightType,
  widthValues,
  heightValues,
  setWidthType,
  setHeightType,
}) => (
  <View style={{ flex: 1, padding: 10 }}>
    <View style={styles.row}>
      <Text style={styles.label}>Width </Text>
      {widthValues.map(value => (
        <TouchableOpacity
          key={value}
          onPress={() => setWidthType(value)}
          style={[styles.button, widthType === value && styles.selected]}
        >
          <Text style={[styles.buttonLabel, widthType === value && styles.selectedLabel]}>
            {value}
          </Text>
        </TouchableOpacity>
      ))}
    </View>

    <View style={styles.row}>
      <Text style={styles.label}>Height </Text>
      {heightValues.map(value => (
        <TouchableOpacity
          key={value}
          onPress={() => setHeightType(value)}
          style={[styles.button, heightType === value && styles.selected]}
        >
          <Text style={[styles.buttonLabel, heightType === value && styles.selectedLabel]}>
            {value}
          </Text>
        </TouchableOpacity>
      ))}
    </View>

    {children}
  </View>
);

const PositionLayout = () => {
  const [position, setPosition] = useState('relative');

  return (
    <PreviewLayoutPosition
      label="position"
      values={['relative', 'absolute', 'static']}
      selectedValue={position}
      setSelectedValue={setPosition}
    >
      <View
        style={[
          styles.box,
          { top: 25, left: 25, position, backgroundColor: 'powderblue' },
        ]}
      />
      <View
        style={[
          styles.box,
          { top: 50, left: 50, position, backgroundColor: 'skyblue' },
        ]}
      />
      <View
        style={[
          styles.box,
          { top: 75, left: 75, position, backgroundColor: 'steelblue' },
        ]}
      />
    </PreviewLayoutPosition>
  );
};

const PreviewLayoutPosition = ({ label, children, values, selectedValue, setSelectedValue }) => (
  <View style={{ padding: 10, flex: 1 }}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.row}>
      {values.map(value => (
        <TouchableOpacity
          key={value}
          onPress={() => setSelectedValue(value)}
          style={[styles.button, selectedValue === value && styles.selected]}
        >
          <Text style={[styles.buttonLabel, selectedValue === value && styles.selectedLabel]}>
            {value}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
    <View style={styles.positionContainer}>{children}</View>
  </View>
);


export default function FlexScreen() {
  return (
    <ScrollView style={{flex: 1}}>
      <FlexExample />
      <FlexDirectionBasics />
      <DirectionLayout />
      <JustifyContentBasics />
      <AlignItemsLayout />
      <AlignSelfLayout />
      <AlignContentLayout />
      <FlexWrapLayout />
       <FlexGrowShrinkBasisLayout />
      <RowGapAndColumnGap /> 
      <WidthHeightBasics /> 
       <PositionLayout /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },

  flexContainer: {
    height: 200,
    backgroundColor: 'aliceblue',
  },

  previewContainer: {
    flex: 1,
    marginTop: 8,
    backgroundColor: 'aliceblue',
    padding: 10,
    minHeight: 200,
    flexWrap: 'wrap',
    maxHeight: 400,
  },

  box: {
    width: 50,
    height: 50,
    margin: 4,
  },

  boxTall: {
    width: 50,
    height: 80,
    margin: 4,
  },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  button: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: 'oldlace',
    marginRight: 6,
    marginBottom: 6,
  },
  selected: {
    backgroundColor: 'coral',
  },
  buttonLabel: {
    color: 'coral',
    fontWeight: '500',
  },
  selectedLabel: {
    color: 'white',
  },
  label: {
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 20,
  },

  boxLabel: {
    padding: 6,
    borderRadius: 4,
    marginBottom: 4,
  },
  labelSmall: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '400',
  },
  input: {
    borderBottomWidth: 1,
    paddingVertical: 3,
    width: 60,
    textAlign: 'center',
  },

  previewLayoutContainer: { padding: 10, flex: 1 },
  inputContainer: {
    gap: 4,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  itemsCenter: { alignItems: 'center' },
  rowGapContainer: {
    flex: 1,
    marginTop: 8,
    backgroundColor: 'aliceblue',
    maxHeight: 400,
    flexWrap: 'wrap',
    alignContent: 'flex-start',
  },
  box1: { backgroundColor: 'orangered' },
  box2: { backgroundColor: 'orange' },
  box3: { backgroundColor: 'mediumseagreen' },
  box4: { backgroundColor: 'deepskyblue' },
  box5: { backgroundColor: 'mediumturquoise' },

  box: {
    width: 50,
    height: 50,
    margin: 4,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  button: {
    padding: 8,
    borderRadius: 4,
    backgroundColor: 'oldlace',
    alignSelf: 'flex-start',
    marginRight: 10,
    marginBottom: 10,
  },
  selected: {
    backgroundColor: 'coral',
  },
  buttonLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: 'coral',
  },
  selectedLabel: {
    color: 'white',
  },
  label: {
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 16,
  },
   positionContainer: {
    flex: 1,
    marginTop: 8,
    backgroundColor: 'aliceblue',
    minHeight: 200,
  },
  box: {
    width: 50,
    height: 50,
    margin: 4,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  button: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: 'oldlace',
    alignSelf: 'flex-start',
    marginHorizontal: '1%',
    marginBottom: 6,
    minWidth: '48%',
    textAlign: 'center',
  },
  selected: {
    backgroundColor: 'coral',
    borderWidth: 0,
  },
  buttonLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: 'coral',
  },
  selectedLabel: {
    color: 'white',
  },
  label: {
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 16,
  },
});

