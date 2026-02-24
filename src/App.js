import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import CounterApp from "./CounterApp";
import Timer from "./Timer";
import Form from "./Form";
import Table from "./Table";
import SearchUsers from "./SearchUsers";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function App() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Counter" {...a11yProps(0)} />
          <Tab label="Timer" {...a11yProps(1)} />
          <Tab label="Form Validation" {...a11yProps(2)} />
          <Tab label="fetch api " {...a11yProps(3)} />
          <Tab label="Search filter" {...a11yProps(4)} />
          <Tab label="Item six" {...a11yProps(5)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        Counter App: <CounterApp />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        Counter App: <Timer />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Form />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Table />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <SearchUsers />
      </CustomTabPanel>
    </Box>
  );
}
