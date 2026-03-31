# User Guide

## Getting Started

### First Launch

1. **Double-click** the "Medical Records" icon on your desktop
2. You'll see the **Welcome Screen** with two profile cards
3. Click on either **Maria Joseph** or **Jothy Maria Joseph** to open their dashboard

## Welcome Screen

The welcome screen features:
- Beautiful animated gradient background
- Two large, easy-to-click profile cards
- Smooth animations and transitions

Simply click on the person whose records you want to view or add.

## Dashboard

### Navigation

- **Back Button**: Return to the welcome screen (top-left corner)
- **Tab Toggle**: Switch between Blood Pressure and Blood Sugar data
- **Person Name**: Displayed at the top center

### Blood Pressure Tab

#### Adding a BP Record

1. Fill in the form fields:
   - **Date**: Defaults to today (can be changed)
   - **Time**: Defaults to current time (can be changed)
   - **Systolic**: Upper blood pressure reading (e.g., 120)
   - **Diastolic**: Lower blood pressure reading (e.g., 80)
   - **Pulse**: Heart rate in bpm (optional)
   - **Position**: Sitting, Standing, or Lying Down
   - **Notes**: Any additional observations (optional)

2. Click **Save Record**
3. The record will immediately appear in the history below

#### Understanding Warnings

If you enter unusual values, you'll see a warning tooltip when hovering over the field:
- **Systolic**: Warning if < 70 or > 200
- **Diastolic**: Warning if < 40 or > 130
- **Pulse**: Warning if < 40 or > 180

These are just warnings - you can still save the record if the value is correct.

#### Insights & Charts

The dashboard shows:
- **Latest Reading**: Most recent BP measurement
- **Average Systolic/Diastolic**: Overall averages
- **Average Pulse**: Average heart rate
- **Highest/Lowest Systolic**: Range of readings
- **Line Chart**: Visual trend of last 10 readings

### Blood Sugar Tab

#### Adding a Sugar Record

1. Fill in the form fields:
   - **Date**: Defaults to today
   - **Time**: Defaults to current time
   - **Reading**: Blood sugar level in mg/dL (e.g., 110)
   - **Type**: Fasting, Post-meal, or Random
   - **Medication**: Current medication (optional)
   - **Notes**: Additional observations (optional)

2. Click **Save Record**
3. The record appears in the history immediately

#### Understanding Warnings

- **Reading**: Warning if < 50 or > 400

#### Insights & Charts

The dashboard shows:
- **Latest Reading**: Most recent sugar level
- **Average Reading**: Overall average
- **Highest/Lowest Reading**: Range of readings
- **Test Type Counts**: Number of fasting/post-meal/random tests
- **Line Chart**: Visual trend of last 10 readings

## Managing Records

### Viewing History

All previous records are displayed in a table below the insights section, sorted by newest first.

### Editing a Record

1. Click the **Edit** button next to any record
2. The row becomes editable with input fields
3. Make your changes
4. Click **Save** to confirm or **Cancel** to discard

### Deleting a Record

1. Click the **Delete** button next to any record
2. Confirm the deletion when prompted
3. The record is permanently removed

## Printing Reports

### Creating a Printable Report

1. Make sure you're on the correct tab (BP or Sugar)
2. Click the **Print Records** button near the history section
3. A print dialog will open
4. Choose your printer or "Save as PDF"
5. Click Print

### What's Included in the Report

The printed report contains:
- App title
- Patient name
- Record type (Blood Pressure or Blood Sugar)
- Date the report was printed
- Total number of records
- Complete table of all records

**For Blood Pressure Reports:**
- Date, Time, Systolic, Diastolic, Pulse, Position, Notes

**For Blood Sugar Reports:**
- Date, Time, Reading, Type, Medication, Notes

## Tips for Best Use

### Daily Tracking

1. **Consistency**: Try to measure at the same time each day
2. **Before Medication**: Record readings before taking medication
3. **Note Position**: Always record if sitting, standing, or lying down
4. **Add Context**: Use the notes field for anything unusual (stress, exercise, etc.)

### Before Doctor Visits

1. Switch to the relevant tab (BP or Sugar)
2. Click **Print Records**
3. Bring the printed report to your appointment

### Data Backup

Your data is stored locally at:
`C:\Users\<username>\AppData\Local\medical-records\medical.db`

**To backup:**
1. Close the app
2. Copy the `medical.db` file to a USB drive or cloud storage
3. Store it safely

**To restore:**
1. Close the app
2. Replace the `medical.db` file with your backup
3. Restart the app

## Keyboard Shortcuts

- **Tab**: Move between form fields
- **Enter**: Submit the form (when focused on a button)
- **Escape**: Cancel editing (when editing a record)

## Troubleshooting

### App Won't Open

- Make sure the app isn't already running (check system tray)
- Try restarting your computer
- Double-click the desktop shortcut again

### Data Not Saving

- Ensure you clicked "Save Record" after filling the form
- Check that all required fields (marked with *) are filled
- Try closing and reopening the app

### Charts Not Showing

- You need at least 2 records for charts to display
- Make sure you're on the correct tab (BP or Sugar)
- Try refreshing by switching tabs

### Print Not Working

- Ensure you have a printer installed (or use "Save as PDF")
- Check printer settings in the print dialog
- Try printing again

## Privacy & Security

- **100% Local**: All data stays on your device
- **No Internet**: App works completely offline
- **No Tracking**: No analytics or data collection
- **No Login**: No accounts or passwords needed

Your medical data is private and secure on your own computer.

## Getting Help

If you encounter any issues:
1. Check this user guide
2. Review the troubleshooting section
3. Contact the developer: https://github.com/kevinsudhan/med-rec

---

**Remember**: This app is a tool to help track health data. Always consult with healthcare professionals for medical advice.
