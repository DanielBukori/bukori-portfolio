const CONFIG = {
  dailyWorkSheet: "Daily Work",
  projectsSheet: "Projects",
  timeZone: "Africa/Dar_es_Salaam",
  dailyWorkHeaders: ["Date", "Task", "Project", "Status"],
  projectHeaders: ["Project", "Progress (%)", "Status", "Updated At"],
};

function setupRoutineSheets() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error("Open this script from the tracking spreadsheet.");
  }
  ensureSheet_(spreadsheet, CONFIG.dailyWorkSheet, CONFIG.dailyWorkHeaders);
  ensureSheet_(spreadsheet, CONFIG.projectsSheet, CONFIG.projectHeaders);
  PropertiesService.getScriptProperties().setProperty(
    "SPREADSHEET_ID",
    spreadsheet.getId(),
  );
}

function doGet() {
  try {
    const spreadsheet = getSpreadsheet_();
    const timeZone = spreadsheet.getSpreadsheetTimeZone() || CONFIG.timeZone;
    const now = new Date();
    const today = Utilities.formatDate(now, timeZone, "yyyy-MM-dd");
    const week = getCurrentWeek_(today);
    const workRows = readRows_(
      spreadsheet,
      CONFIG.dailyWorkSheet,
      CONFIG.dailyWorkHeaders,
    );
    const projectRows = readRows_(
      spreadsheet,
      CONFIG.projectsSheet,
      CONFIG.projectHeaders,
    );

    const workItems = workRows
      .filter(function (row) {
        return String(row.Task || "").trim() !== "";
      })
      .map(function (row) {
        const date = normalizeDate_(row.Date, timeZone);
        if (!date) {
          throw new Error(
            "Daily Work row " + row.__row + " needs a valid Date (YYYY-MM-DD).",
          );
        }

        return {
          id: "work-" + row.__row,
          date: date,
          task: String(row.Task).trim(),
          project: String(row.Project || "").trim(),
          status: getStatusLabel_(row.Status),
          completed: isCompleted_(row.Status),
        };
      });

    const weeklyItems = workItems.filter(function (item) {
      return item.date >= week.start && item.date <= week.end;
    });
    const completedTasks = weeklyItems.filter(function (item) {
      return item.completed;
    }).length;
    const totalTasks = weeklyItems.length;
    const completionPercent =
      totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const projects = projectRows
      .filter(function (row) {
        return String(row.Project || "").trim() !== "";
      })
      .map(function (row) {
        const progress = normalizeProgress_(row["Progress (%)"], row.__row);
        const suppliedStatus = String(row.Status || "").trim();
        return {
          id: "project-" + row.__row,
          name: String(row.Project).trim(),
          progress: progress,
          status:
            suppliedStatus ||
            (progress >= 100
              ? "Completed"
              : progress > 0
                ? "In progress"
                : "Not started"),
          updatedAt: normalizeDate_(row["Updated At"], timeZone),
        };
      });

    return jsonOutput_({
      day: today,
      weeklySummary: {
        label: "Mafanikio ya Wiki (" + week.start + " - " + week.end + ")",
        completedTasks: completedTasks,
        totalTasks: totalTasks,
        completionPercent: completionPercent,
      },
      dailyTasks: workItems.filter(function (item) {
        return item.date === today;
      }),
      projects: projects,
    });
  } catch (error) {
    return jsonOutput_({
      error: true,
      message: error instanceof Error ? error.message : String(error),
    });
  }
}

function getSpreadsheet_() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty(
    "SPREADSHEET_ID",
  );
  if (!spreadsheetId) {
    throw new Error("Run setupRoutineSheets() before deploying.");
  }
  return SpreadsheetApp.openById(spreadsheetId);
}

function ensureSheet_(spreadsheet, name, headers) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return;
  }

  const existingHeaders = sheet
    .getRange(1, 1, 1, headers.length)
    .getDisplayValues()[0]
    .map(function (header) {
      return String(header).trim().toLowerCase();
    });
  const matches = headers.every(function (header, index) {
    return existingHeaders[index] === header.toLowerCase();
  });
  if (!matches) {
    throw new Error(
      'Sheet "' +
        name +
        '" already has data with different headers. No data was changed.',
    );
  }
}

function readRows_(spreadsheet, sheetName, requiredHeaders) {
  const sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet || sheet.getLastRow() === 0) {
    throw new Error(
      'Missing "' +
        sheetName +
        '" sheet. Run setupRoutineSheets() before deploying.',
    );
  }

  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(function (header) {
    return String(header).trim();
  });
  const indexes = {};
  headers.forEach(function (header, index) {
    indexes[header.toLowerCase()] = index;
  });

  requiredHeaders.forEach(function (header) {
    if (indexes[header.toLowerCase()] === undefined) {
      throw new Error(
        'Sheet "' + sheetName + '" is missing the "' + header + '" header.',
      );
    }
  });

  return values.slice(1).map(function (cells, offset) {
    const row = { __row: offset + 2 };
    requiredHeaders.forEach(function (header) {
      row[header] = cells[indexes[header.toLowerCase()]];
    });
    return row;
  });
}

function getCurrentWeek_(today) {
  const date = new Date(today + "T00:00:00Z");
  const dayFromMonday = (date.getUTCDay() + 6) % 7;
  const monday = new Date(date);
  monday.setUTCDate(date.getUTCDate() - dayFromMonday);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);

  return {
    start: Utilities.formatDate(monday, "UTC", "yyyy-MM-dd"),
    end: Utilities.formatDate(sunday, "UTC", "yyyy-MM-dd"),
  };
}

function normalizeDate_(value, timeZone) {
  if (value instanceof Date && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, timeZone, "yyyy-MM-dd");
  }

  const text = String(value || "").trim();
  if (!text) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;

  const parsed = new Date(text);
  return isNaN(parsed.getTime())
    ? ""
    : Utilities.formatDate(parsed, timeZone, "yyyy-MM-dd");
}

function isCompleted_(value) {
  if (value === true) return true;
  const normalized = String(value || "").trim().toLowerCase();
  return ["done", "completed", "complete", "yes", "ndio", "true", "✓", "✔"].indexOf(
    normalized,
  ) >= 0;
}

function getStatusLabel_(value) {
  const text = String(value || "").trim();
  return isCompleted_(value) ? "Completed" : text || "Pending";
}

function normalizeProgress_(value, rowNumber) {
  if (value === "" || value === null) return 0;
  const text = String(value).trim();
  const hasPercentSign = text.endsWith("%");
  const number = Number(hasPercentSign ? text.slice(0, -1) : text);
  if (!isFinite(number) || number < 0 || number > 100) {
    throw new Error(
      'Projects row ' + rowNumber + ' needs Progress (%) from 0 to 100.',
    );
  }
  return number;
}

function jsonOutput_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
