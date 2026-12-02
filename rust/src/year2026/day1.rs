struct Frequency {
    id: usize,
    count: usize,
}

pub fn both(input: String) -> (usize, usize) {
    let mut id_counts = [0; 1000];

    let mut x: Option<Frequency> = None;
    let mut y: Option<Frequency> = None;
    let mut z: Option<Frequency> = None;
    let mut u: Option<Frequency> = None;
    let mut v: Option<Frequency> = None;
    let mut w: Option<Frequency> = None;

    for line in input.lines() {
        let id = line.parse::<usize>().unwrap();
        let current_count = {
            id_counts[id] += 1;
            id_counts[id]
        };
        if x.is_none()
            || (x.as_ref().unwrap().id == id)
            || (current_count > x.as_ref().unwrap().count)
        {
            if y.is_some() && y.as_ref().unwrap().id == id {
                y = x;
            } else if z.is_some() && z.as_ref().unwrap().id == id {
                z = y;
                y = x;
            }
            x = Some(Frequency {
                id: id,
                count: current_count,
            });
        } else if y.is_none()
            || (y.as_ref().unwrap().id == id)
            || (current_count > y.as_ref().unwrap().count)
        {
            if z.is_some() && z.as_ref().unwrap().id == id {
                z = y;
            }
            y = Some(Frequency {
                id,
                count: current_count,
            })
        } else if z.is_none()
            || (z.as_ref().unwrap().id == id)
            || (current_count > z.as_ref().unwrap().count)
        {
            z = Some(Frequency {
                id,
                count: current_count,
            })
        }
        if w.is_none()
            || (w.as_ref().unwrap().id == id)
            || (current_count < w.as_ref().unwrap().count)
        {
            if v.is_some() && v.as_ref().unwrap().id == id {
                v = w;
            } else if u.is_some() && u.as_ref().unwrap().id == id {
                u = v;
                v = w;
            }
            w = Some(Frequency {
                id: id,
                count: current_count,
            });
        } else if v.is_none()
            || (v.as_ref().unwrap().id == id)
            || (current_count < v.as_ref().unwrap().count)
        {
            if u.is_some() && u.as_ref().unwrap().id == id {
                u = v;
            }
            v = Some(Frequency {
                id,
                count: current_count,
            })
        } else if u.is_none()
            || (u.as_ref().unwrap().id == id)
            || (current_count < u.as_ref().unwrap().count)
        {
            u = Some(Frequency {
                id,
                count: current_count,
            })
        }
    }

    let part1 = x.unwrap().id * y.unwrap().id * z.unwrap().id;
    let part2 = u.unwrap().id * v.unwrap().id * w.unwrap().id;
    return (part1, part2);
}
